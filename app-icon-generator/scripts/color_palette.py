#!/usr/bin/env python3
"""
Generate harmonious color palettes for icon designs.

Provides various color harmony methods:
- Complementary
- Analogous
- Triadic
- Split complementary
- Tetradic
"""

import sys
import json
import colorsys
from typing import List, Tuple


class ColorPalette:
    """Generate harmonious color palettes."""

    @staticmethod
    def hex_to_rgb(hex_color: str) -> Tuple[int, int, int]:
        """Convert hex color to RGB tuple."""
        hex_color = hex_color.lstrip('#')
        return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))

    @staticmethod
    def rgb_to_hex(rgb: Tuple[int, int, int]) -> str:
        """Convert RGB tuple to hex color."""
        return '#{:02x}{:02x}{:02x}'.format(*rgb)

    @staticmethod
    def rgb_to_hsl(rgb: Tuple[int, int, int]) -> Tuple[float, float, float]:
        """Convert RGB to HSL."""
        r, g, b = [x / 255.0 for x in rgb]
        h, l, s = colorsys.rgb_to_hls(r, g, b)
        return h * 360, s * 100, l * 100

    @staticmethod
    def hsl_to_rgb(hsl: Tuple[float, float, float]) -> Tuple[int, int, int]:
        """Convert HSL to RGB."""
        h, s, l = hsl[0] / 360.0, hsl[1] / 100.0, hsl[2] / 100.0
        r, g, b = colorsys.hls_to_rgb(h, l, s)
        return int(r * 255), int(g * 255), int(b * 255)

    def generate_complementary(self, base_color: str) -> List[str]:
        """Generate complementary color scheme."""
        rgb = self.hex_to_rgb(base_color)
        h, s, l = self.rgb_to_hsl(rgb)

        colors = [
            base_color,
            self.rgb_to_hex(self.hsl_to_rgb(((h + 180) % 360, s, l)))
        ]

        return colors

    def generate_analogous(self, base_color: str, angle: int = 30) -> List[str]:
        """Generate analogous color scheme."""
        rgb = self.hex_to_rgb(base_color)
        h, s, l = self.rgb_to_hsl(rgb)

        colors = [
            self.rgb_to_hex(self.hsl_to_rgb(((h - angle) % 360, s, l))),
            base_color,
            self.rgb_to_hex(self.hsl_to_rgb(((h + angle) % 360, s, l)))
        ]

        return colors

    def generate_triadic(self, base_color: str) -> List[str]:
        """Generate triadic color scheme."""
        rgb = self.hex_to_rgb(base_color)
        h, s, l = self.rgb_to_hsl(rgb)

        colors = [
            base_color,
            self.rgb_to_hex(self.hsl_to_rgb(((h + 120) % 360, s, l))),
            self.rgb_to_hex(self.hsl_to_rgb(((h + 240) % 360, s, l)))
        ]

        return colors

    def generate_split_complementary(self, base_color: str) -> List[str]:
        """Generate split complementary color scheme."""
        rgb = self.hex_to_rgb(base_color)
        h, s, l = self.rgb_to_hsl(rgb)

        colors = [
            base_color,
            self.rgb_to_hex(self.hsl_to_rgb(((h + 150) % 360, s, l))),
            self.rgb_to_hex(self.hsl_to_rgb(((h + 210) % 360, s, l)))
        ]

        return colors

    def generate_tetradic(self, base_color: str) -> List[str]:
        """Generate tetradic (double complementary) color scheme."""
        rgb = self.hex_to_rgb(base_color)
        h, s, l = self.rgb_to_hsl(rgb)

        colors = [
            base_color,
            self.rgb_to_hex(self.hsl_to_rgb(((h + 90) % 360, s, l))),
            self.rgb_to_hex(self.hsl_to_rgb(((h + 180) % 360, s, l))),
            self.rgb_to_hex(self.hsl_to_rgb(((h + 270) % 360, s, l)))
        ]

        return colors

    def generate_monochromatic(self, base_color: str) -> List[str]:
        """Generate monochromatic color scheme with varying lightness."""
        rgb = self.hex_to_rgb(base_color)
        h, s, l = self.rgb_to_hsl(rgb)

        colors = [
            self.rgb_to_hex(self.hsl_to_rgb((h, s, min(90, l + 30)))),
            self.rgb_to_hex(self.hsl_to_rgb((h, s, min(80, l + 15)))),
            base_color,
            self.rgb_to_hex(self.hsl_to_rgb((h, s, max(20, l - 15)))),
            self.rgb_to_hex(self.hsl_to_rgb((h, s, max(10, l - 30))))
        ]

        return colors

    def generate_all_schemes(self, base_color: str) -> dict:
        """Generate all color schemes from a base color."""
        return {
            "complementary": self.generate_complementary(base_color),
            "analogous": self.generate_analogous(base_color),
            "triadic": self.generate_triadic(base_color),
            "split_complementary": self.generate_split_complementary(base_color),
            "tetradic": self.generate_tetradic(base_color),
            "monochromatic": self.generate_monochromatic(base_color)
        }


# Pre-defined popular palettes
POPULAR_PALETTES = {
    "vibrant": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8"],
    "pastel": ["#FFB3BA", "#BAFFC9", "#BAE1FF", "#FFFFBA", "#FFB3FF"],
    "corporate": ["#2C3E50", "#3498DB", "#E74C3C", "#ECF0F1", "#95A5A6"],
    "nature": ["#2ECC71", "#27AE60", "#16A085", "#1ABC9C", "#F39C12"],
    "sunset": ["#FF6B35", "#F7931E", "#FDC830", "#F37335", "#C62368"],
    "ocean": ["#006994", "#0892A5", "#1AC0C6", "#61E8E1", "#89E8E4"],
    "forest": ["#2D4A3E", "#3E6259", "#4F7A70", "#6B9A8D", "#8ABAA5"],
    "berry": ["#8E2157", "#BA3F7F", "#E35FA2", "#FF7FC5", "#FFA0D4"],
    "citrus": ["#F4A261", "#E76F51", "#E9C46A", "#2A9D8F", "#264653"],
    "midnight": ["#1A1A2E", "#16213E", "#0F3460", "#533483", "#E94560"],
    "sakura": ["#FFE5EC", "#FFC7D8", "#FFA9C3", "#E98BA8", "#D66D8D"],
    "modern": ["#000000", "#FFFFFF", "#FF6B6B", "#4ECDC4", "#FFE66D"]
}


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage:")
        print("  python color_palette.py <hex_color>         - Generate all schemes")
        print("  python color_palette.py list                - List popular palettes")
        print("  python color_palette.py get <palette_name>  - Get popular palette")
        sys.exit(1)

    generator = ColorPalette()

    if sys.argv[1] == "list":
        print(json.dumps(list(POPULAR_PALETTES.keys()), indent=2))
    elif sys.argv[1] == "get":
        if len(sys.argv) < 3:
            print("Error: Provide palette name")
            sys.exit(1)
        palette_name = sys.argv[2]
        if palette_name in POPULAR_PALETTES:
            print(json.dumps(POPULAR_PALETTES[palette_name], indent=2))
        else:
            print(f"Error: Unknown palette '{palette_name}'")
            sys.exit(1)
    else:
        base_color = sys.argv[1]
        schemes = generator.generate_all_schemes(base_color)
        print(json.dumps(schemes, indent=2))
