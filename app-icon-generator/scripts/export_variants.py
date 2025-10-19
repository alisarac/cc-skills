#!/usr/bin/env python3
"""
Export icon variants for light/dark mode.

Automatically adjusts colors and brightness for optimal visibility
in different appearance modes.
"""

import sys
import json
from pathlib import Path
from typing import Dict, List
try:
    from PIL import Image, ImageEnhance, ImageOps
    PIL_AVAILABLE = True
except ImportError:
    PIL_AVAILABLE = False


class VariantExporter:
    """Generate light/dark mode variants of icons."""

    def __init__(self):
        if not PIL_AVAILABLE:
            raise ImportError("PIL (Pillow) is required. Install with: pip install Pillow")

    def create_dark_mode_variant(self, icon_path: str, output_path: str = None) -> str:
        """
        Create dark mode variant by adjusting brightness and contrast.

        Args:
            icon_path: Path to original icon
            output_path: Path to save dark variant (default: adds _dark suffix)

        Returns:
            Path to generated dark mode icon
        """
        if output_path is None:
            path = Path(icon_path)
            output_path = str(path.parent / f"{path.stem}_dark{path.suffix}")

        img = Image.open(icon_path).convert('RGBA')

        # Slightly brighten for dark backgrounds
        enhancer = ImageEnhance.Brightness(img)
        img = enhancer.enhance(1.15)

        # Increase contrast slightly
        enhancer = ImageEnhance.Contrast(img)
        img = enhancer.enhance(1.1)

        img.save(output_path)
        return output_path

    def create_light_mode_variant(self, icon_path: str, output_path: str = None) -> str:
        """
        Create light mode variant by adjusting brightness.

        Args:
            icon_path: Path to original icon
            output_path: Path to save light variant (default: adds _light suffix)

        Returns:
            Path to generated light mode icon
        """
        if output_path is None:
            path = Path(icon_path)
            output_path = str(path.parent / f"{path.stem}_light{path.suffix}")

        img = Image.open(icon_path).convert('RGBA')

        # Slightly darken for light backgrounds
        enhancer = ImageEnhance.Brightness(img)
        img = enhancer.enhance(0.92)

        # Reduce saturation slightly
        enhancer = ImageEnhance.Color(img)
        img = enhancer.enhance(0.95)

        img.save(output_path)
        return output_path

    def create_inverted_variant(self, icon_path: str, output_path: str = None) -> str:
        """
        Create inverted color variant.

        Args:
            icon_path: Path to original icon
            output_path: Path to save inverted variant (default: adds _inverted suffix)

        Returns:
            Path to generated inverted icon
        """
        if output_path is None:
            path = Path(icon_path)
            output_path = str(path.parent / f"{path.stem}_inverted{path.suffix}")

        img = Image.open(icon_path).convert('RGBA')

        # Split into RGB and alpha
        rgb = img.convert('RGB')
        alpha = img.split()[3] if img.mode == 'RGBA' else None

        # Invert RGB channels
        rgb = ImageOps.invert(rgb)

        # Recombine with original alpha
        if alpha:
            img = Image.merge('RGBA', (*rgb.split(), alpha))
        else:
            img = rgb

        img.save(output_path)
        return output_path

    def create_all_variants(self, icon_path: str) -> Dict[str, str]:
        """
        Create all variants (light, dark, inverted).

        Args:
            icon_path: Path to original icon

        Returns:
            Dict mapping variant names to file paths
        """
        return {
            "original": icon_path,
            "dark": self.create_dark_mode_variant(icon_path),
            "light": self.create_light_mode_variant(icon_path),
            "inverted": self.create_inverted_variant(icon_path)
        }

    def batch_create_variants(self, icon_paths: List[str], variant_type: str = "all") -> Dict:
        """
        Create variants for multiple icons.

        Args:
            icon_paths: List of icon file paths
            variant_type: Type of variant ("dark", "light", "inverted", or "all")

        Returns:
            Dict mapping original paths to variant paths
        """
        results = {}

        for icon_path in icon_paths:
            if variant_type == "all":
                results[icon_path] = self.create_all_variants(icon_path)
            elif variant_type == "dark":
                results[icon_path] = {"dark": self.create_dark_mode_variant(icon_path)}
            elif variant_type == "light":
                results[icon_path] = {"light": self.create_light_mode_variant(icon_path)}
            elif variant_type == "inverted":
                results[icon_path] = {"inverted": self.create_inverted_variant(icon_path)}

        return results


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage:")
        print("  python export_variants.py <icon_path> [variant_type]")
        print("  python export_variants.py batch <icons_json> [variant_type]")
        print("\nVariant types: dark, light, inverted, all (default)")
        sys.exit(1)

    if not PIL_AVAILABLE:
        print("Error: Pillow is required. Install with: pip install Pillow")
        sys.exit(1)

    exporter = VariantExporter()

    if sys.argv[1] == "batch":
        if len(sys.argv) < 3:
            print("Error: Provide icons JSON file")
            sys.exit(1)

        with open(sys.argv[2], 'r') as f:
            icon_paths = json.load(f)

        variant_type = sys.argv[3] if len(sys.argv) > 3 else "all"

        # Flatten icon paths if it's a dict
        if isinstance(icon_paths, dict):
            all_paths = []
            for paths in icon_paths.values():
                all_paths.extend(paths)
            icon_paths = all_paths

        results = exporter.batch_create_variants(icon_paths, variant_type)
        print(json.dumps(results, indent=2))

    else:
        icon_path = sys.argv[1]
        variant_type = sys.argv[2] if len(sys.argv) > 2 else "all"

        if variant_type == "all":
            results = exporter.create_all_variants(icon_path)
        elif variant_type == "dark":
            results = {"dark": exporter.create_dark_mode_variant(icon_path)}
        elif variant_type == "light":
            results = {"light": exporter.create_light_mode_variant(icon_path)}
        elif variant_type == "inverted":
            results = {"inverted": exporter.create_inverted_variant(icon_path)}
        else:
            print(f"Error: Unknown variant type '{variant_type}'")
            sys.exit(1)

        print(json.dumps(results, indent=2))
