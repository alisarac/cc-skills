#!/usr/bin/env python3
"""
Generate preview grids showing icons at various sizes and backgrounds.

Creates HTML previews to visualize how icons look at different scales.
"""

import sys
import json
from pathlib import Path
from typing import List, Dict


class PreviewGenerator:
    """Generate preview grids for icon sets."""

    def generate_html_preview(self, icons: Dict[str, List[str]], output_path: str = "icon_preview.html"):
        """
        Generate HTML preview of all icons.

        Args:
            icons: Dict mapping platform names to icon file paths
            output_path: Where to save the HTML preview
        """
        html = """<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>App Icon Preview</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 0;
            padding: 20px;
            background: #f5f5f5;
        }
        .container {
            max-width: 1400px;
            margin: 0 auto;
        }
        h1 {
            color: #333;
            margin-bottom: 30px;
        }
        .platform-section {
            background: white;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 30px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        h2 {
            color: #555;
            margin-top: 0;
            margin-bottom: 20px;
            font-size: 20px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .icon-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 20px;
        }
        .icon-item {
            text-align: center;
        }
        .icon-display {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 10px;
        }
        .icon-bg {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
            border-radius: 8px;
            margin: 4px;
        }
        .bg-white {
            background: white;
            border: 1px solid #e0e0e0;
        }
        .bg-light {
            background: #f0f0f0;
        }
        .bg-dark {
            background: #333;
        }
        .bg-black {
            background: #000;
        }
        .icon-info {
            font-size: 12px;
            color: #666;
        }
        .icon-name {
            font-weight: 600;
            margin-bottom: 4px;
        }
        .icon-size {
            color: #999;
        }
        img {
            display: block;
            max-width: 100%;
            height: auto;
        }
        .size-showcase {
            display: flex;
            align-items: flex-end;
            justify-content: center;
            gap: 16px;
            padding: 24px;
            background: white;
            border-radius: 8px;
            border: 1px solid #e0e0e0;
            margin-bottom: 12px;
        }
        .showcase-item {
            text-align: center;
        }
        .showcase-item img {
            margin: 0 auto;
        }
        .showcase-label {
            margin-top: 8px;
            font-size: 11px;
            color: #999;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎨 App Icon Preview</h1>
"""

        # Add platforms
        for platform, icon_paths in icons.items():
            if not icon_paths:
                continue

            html += f"""
        <div class="platform-section">
            <h2>{platform.upper()} Icons</h2>
"""

            # Size showcase (if we have multiple sizes)
            if len(icon_paths) > 1:
                html += """
            <div class="size-showcase">
"""
                # Show up to 5 different sizes
                sample_icons = icon_paths[:5]
                for icon_path in sample_icons:
                    icon_file = Path(icon_path)
                    html += f"""
                <div class="showcase-item">
                    <img src="{icon_path}" alt="{icon_file.name}">
                    <div class="showcase-label">{icon_file.name}</div>
                </div>
"""
                html += """
            </div>
"""

            # Icon grid
            html += """
            <div class="icon-grid">
"""

            for icon_path in icon_paths:
                icon_file = Path(icon_path)

                # Try to determine size from filename or actual file
                size_info = icon_file.stem

                html += f"""
                <div class="icon-item">
                    <div class="icon-display">
                        <div>
                            <div class="icon-bg bg-white">
                                <img src="{icon_path}" alt="{icon_file.name}" style="max-width: 64px;">
                            </div>
                            <div class="icon-bg bg-dark">
                                <img src="{icon_path}" alt="{icon_file.name}" style="max-width: 64px;">
                            </div>
                        </div>
                    </div>
                    <div class="icon-info">
                        <div class="icon-name">{icon_file.name}</div>
                        <div class="icon-size">{size_info}</div>
                    </div>
                </div>
"""

            html += """
            </div>
        </div>
"""

        html += """
    </div>
</body>
</html>
"""

        with open(output_path, 'w') as f:
            f.write(html)

        return output_path

    def generate_side_by_side_preview(self, icon_paths: List[str], output_path: str = "comparison.html"):
        """
        Generate side-by-side comparison of icons on different backgrounds.

        Args:
            icon_paths: List of icon file paths to compare
            output_path: Where to save the HTML preview
        """
        html = """<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Icon Comparison</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 40px;
            background: #fafafa;
        }
        .comparison {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 24px;
            margin-bottom: 40px;
        }
        .icon-card {
            background: white;
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 2px 12px rgba(0,0,0,0.08);
        }
        h3 {
            margin-top: 0;
            color: #333;
            font-size: 16px;
        }
        .backgrounds {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-top: 16px;
        }
        .bg-preview {
            padding: 24px;
            border-radius: 8px;
            text-align: center;
        }
        .bg-white { background: white; border: 1px solid #ddd; }
        .bg-light { background: #f5f5f5; }
        .bg-dark { background: #2c2c2c; }
        .bg-black { background: #000; }
        .bg-preview img {
            max-width: 80px;
            height: auto;
        }
        .bg-label {
            margin-top: 8px;
            font-size: 11px;
            color: #999;
        }
        .bg-dark .bg-label,
        .bg-black .bg-label {
            color: #aaa;
        }
    </style>
</head>
<body>
    <h1>Icon Background Comparison</h1>
    <div class="comparison">
"""

        for icon_path in icon_paths:
            icon_file = Path(icon_path)

            html += f"""
        <div class="icon-card">
            <h3>{icon_file.name}</h3>
            <div class="backgrounds">
                <div class="bg-preview bg-white">
                    <img src="{icon_path}" alt="White BG">
                    <div class="bg-label">White</div>
                </div>
                <div class="bg-preview bg-light">
                    <img src="{icon_path}" alt="Light BG">
                    <div class="bg-label">Light</div>
                </div>
                <div class="bg-preview bg-dark">
                    <img src="{icon_path}" alt="Dark BG">
                    <div class="bg-label">Dark</div>
                </div>
                <div class="bg-preview bg-black">
                    <img src="{icon_path}" alt="Black BG">
                    <div class="bg-label">Black</div>
                </div>
            </div>
        </div>
"""

        html += """
    </div>
</body>
</html>
"""

        with open(output_path, 'w') as f:
            f.write(html)

        return output_path


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python preview_generator.py <icons_json> [output.html]")
        sys.exit(1)

    with open(sys.argv[1], 'r') as f:
        icons = json.load(f)

    output_path = sys.argv[2] if len(sys.argv) > 2 else "icon_preview.html"

    generator = PreviewGenerator()
    result = generator.generate_html_preview(icons, output_path)

    print(f"Preview generated: {result}")
