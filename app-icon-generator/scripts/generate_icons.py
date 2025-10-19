#!/usr/bin/env python3
"""
Generate app icons at multiple sizes from p5.js algorithmic art code.

This script takes p5.js code and generates PNG icons at all required sizes
for iOS, Android, and Web/PWA platforms.
"""

import os
import sys
import json
import subprocess
import tempfile
from pathlib import Path
from typing import List, Dict, Tuple


# Icon size specifications for different platforms
ICON_SIZES = {
    "ios": [
        # iPhone/iPad notification icons
        (20, 1), (20, 2), (20, 3),
        # iPhone/iPad settings icons
        (29, 1), (29, 2), (29, 3),
        # iPhone/iPad spotlight icons
        (40, 2), (40, 3),
        # iPhone app icons
        (60, 2), (60, 3),
        # iPad app icons
        (76, 1), (76, 2),
        # iPad Pro app icon
        (83.5, 2),
        # App Store icon
        (1024, 1),
    ],
    "android": [
        # Different density icons
        ("mdpi", 48),
        ("hdpi", 72),
        ("xhdpi", 96),
        ("xxhdpi", 144),
        ("xxxhdpi", 192),
    ],
    "pwa": [
        # Favicon
        (16, "favicon-16x16.png"),
        (32, "favicon-32x32.png"),
        # Apple touch icons
        (180, "apple-touch-icon.png"),
        # Android chrome
        (192, "android-chrome-192x192.png"),
        (512, "android-chrome-512x512.png"),
        # Generic manifest icons
        (144, "icon-144x144.png"),
        (256, "icon-256x256.png"),
    ]
}


class IconGenerator:
    """Generate icons from p5.js code using headless browser rendering."""

    def __init__(self, p5_code: str, output_dir: str = "."):
        self.p5_code = p5_code
        self.output_dir = Path(output_dir).resolve()
        self.output_dir.mkdir(parents=True, exist_ok=True)

    def _create_html_template(self, size: int, seed: int = 42) -> str:
        """Create HTML file with p5.js code for rendering."""
        html = f"""<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.7.0/p5.min.js"></script>
    <style>
        body {{ margin: 0; padding: 0; overflow: hidden; }}
        canvas {{ display: block; }}
    </style>
</head>
<body>
    <script>
        // Set random seed for reproducibility
        const SEED = {seed};

        function setup() {{
            createCanvas({size}, {size});
            randomSeed(SEED);
            noiseSeed(SEED);
            noLoop(); // Render once
        }}

        function draw() {{
            {self.p5_code}

            // Signal completion
            console.log('RENDER_COMPLETE');
        }}
    </script>
</body>
</html>"""
        return html

    def _render_with_playwright(self, html_file: str, output_file: str, size: int):
        """Render HTML to PNG using Playwright (if available)."""
        try:
            from playwright.sync_api import sync_playwright

            with sync_playwright() as p:
                browser = p.chromium.launch()
                page = browser.new_page(viewport={"width": size, "height": size})
                page.goto(f"file://{html_file}")

                # Wait for render completion
                page.wait_for_function("() => console.log('RENDER_COMPLETE')", timeout=5000)

                # Take screenshot
                page.screenshot(path=output_file, omit_background=False)
                browser.close()

            return True
        except ImportError:
            return False

    def _render_with_puppeteer(self, html_file: str, output_file: str, size: int):
        """Render HTML to PNG using Puppeteer (Node.js)."""
        script = f"""
const puppeteer = require('puppeteer');

(async () => {{
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setViewport({{ width: {size}, height: {size} }});
    await page.goto('file://{html_file}');

    // Wait for render
    await page.waitForFunction(() => {{
        return document.body.textContent.includes('RENDER_COMPLETE');
    }}, {{ timeout: 5000 }});

    await page.screenshot({{ path: '{output_file}', omitBackground: false }});
    await browser.close();
}})();
"""

        with tempfile.NamedTemporaryFile(mode='w', suffix='.js', delete=False) as f:
            f.write(script)
            script_file = f.name

        try:
            subprocess.run(['node', script_file], check=True, capture_output=True)
            return True
        except (subprocess.CalledProcessError, FileNotFoundError):
            return False
        finally:
            os.unlink(script_file)

    def generate_icon(self, size: int, output_path: str, seed: int = 42) -> bool:
        """
        Generate a single icon at specified size.

        Args:
            size: Icon size in pixels (width and height)
            output_path: Path to save the PNG file
            seed: Random seed for reproducible generation

        Returns:
            True if successful, False otherwise
        """
        # Create temporary HTML file
        html_content = self._create_html_template(size, seed)

        with tempfile.NamedTemporaryFile(mode='w', suffix='.html', delete=False) as f:
            f.write(html_content)
            html_file = f.name

        try:
            # Try Playwright first
            if self._render_with_playwright(html_file, output_path, size):
                return True

            # Fall back to Puppeteer
            if self._render_with_puppeteer(html_file, output_path, size):
                return True

            print(f"Warning: Could not render icon. Install playwright or puppeteer.", file=sys.stderr)
            return False

        finally:
            os.unlink(html_file)

    def generate_ios_icons(self, seed: int = 42) -> List[str]:
        """Generate all iOS icon sizes."""
        generated = []

        for base_size, scale in ICON_SIZES["ios"]:
            size = int(base_size * scale)
            filename = f"Icon-{int(base_size)}@{int(scale)}x.png" if scale > 1 else f"Icon-{int(base_size)}.png"
            output_path = self.output_dir / "ios" / filename
            output_path.parent.mkdir(parents=True, exist_ok=True)

            if self.generate_icon(size, str(output_path), seed):
                generated.append(str(output_path))

        return generated

    def generate_android_icons(self, seed: int = 42) -> List[str]:
        """Generate all Android icon sizes."""
        generated = []

        for density, size in ICON_SIZES["android"]:
            output_path = self.output_dir / "android" / f"mipmap-{density}" / "ic_launcher.png"
            output_path.parent.mkdir(parents=True, exist_ok=True)

            if self.generate_icon(size, str(output_path), seed):
                generated.append(str(output_path))

        return generated

    def generate_pwa_icons(self, seed: int = 42) -> List[str]:
        """Generate all PWA/Web icon sizes."""
        generated = []

        for size, filename in ICON_SIZES["pwa"]:
            output_path = self.output_dir / "pwa" / filename
            output_path.parent.mkdir(parents=True, exist_ok=True)

            if self.generate_icon(size, str(output_path), seed):
                generated.append(str(output_path))

        # Also generate .ico favicon
        # Note: Would need additional tool like Pillow to convert PNG to ICO

        return generated

    def generate_all(self, platforms: List[str] = None, seed: int = 42) -> Dict[str, List[str]]:
        """
        Generate icons for specified platforms.

        Args:
            platforms: List of platforms ("ios", "android", "pwa"). If None, generates for all.
            seed: Random seed for reproducible generation

        Returns:
            Dict mapping platform names to lists of generated file paths
        """
        if platforms is None:
            platforms = ["ios", "android", "pwa"]

        result = {}

        if "ios" in platforms:
            result["ios"] = self.generate_ios_icons(seed)

        if "android" in platforms:
            result["android"] = self.generate_android_icons(seed)

        if "pwa" in platforms:
            result["pwa"] = self.generate_pwa_icons(seed)

        return result


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python generate_icons.py <p5_code_file> [output_dir] [platforms] [seed]")
        print("\nPlatforms: ios, android, pwa (comma-separated, default: all)")
        print("Seed: Random seed for reproducible generation (default: 42)")
        sys.exit(1)

    code_file = sys.argv[1]
    output_dir = sys.argv[2] if len(sys.argv) > 2 else "."
    platforms = sys.argv[3].split(",") if len(sys.argv) > 3 else None
    seed = int(sys.argv[4]) if len(sys.argv) > 4 else 42

    # Read p5.js code
    with open(code_file, 'r') as f:
        p5_code = f.read()

    # Generate icons
    generator = IconGenerator(p5_code, output_dir)
    result = generator.generate_all(platforms, seed)

    # Print results
    print(json.dumps(result, indent=2))
