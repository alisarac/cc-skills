#!/usr/bin/env python3
"""
Validate color contrast and accessibility of generated icons.

Checks:
- Contrast ratios for visibility
- Readability at small sizes
- Dark/light mode compatibility
"""

import sys
from pathlib import Path
from typing import Dict, Tuple, List
try:
    from PIL import Image
    import numpy as np
    PIL_AVAILABLE = True
except ImportError:
    PIL_AVAILABLE = False


class ContrastValidator:
    """Validate icon contrast and accessibility."""

    def __init__(self):
        if not PIL_AVAILABLE:
            raise ImportError("PIL (Pillow) is required. Install with: pip install Pillow numpy")

    def get_relative_luminance(self, rgb: Tuple[int, int, int]) -> float:
        """
        Calculate relative luminance of RGB color.

        Args:
            rgb: Tuple of (R, G, B) values (0-255)

        Returns:
            Relative luminance (0-1)
        """
        r, g, b = [x / 255.0 for x in rgb]

        # Convert to linear RGB
        def to_linear(c):
            return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

        r_lin, g_lin, b_lin = map(to_linear, [r, g, b])

        # Calculate luminance
        return 0.2126 * r_lin + 0.7152 * g_lin + 0.0722 * b_lin

    def get_contrast_ratio(self, color1: Tuple[int, int, int], color2: Tuple[int, int, int]) -> float:
        """
        Calculate WCAG contrast ratio between two colors.

        Args:
            color1: RGB tuple
            color2: RGB tuple

        Returns:
            Contrast ratio (1-21)
        """
        l1 = self.get_relative_luminance(color1)
        l2 = self.get_relative_luminance(color2)

        lighter = max(l1, l2)
        darker = min(l1, l2)

        return (lighter + 0.05) / (darker + 0.05)

    def get_dominant_colors(self, image_path: str, num_colors: int = 5) -> List[Tuple[int, int, int]]:
        """
        Extract dominant colors from icon.

        Args:
            image_path: Path to icon file
            num_colors: Number of dominant colors to extract

        Returns:
            List of RGB tuples
        """
        img = Image.open(image_path).convert('RGB')
        img = img.resize((100, 100))  # Downsample for speed

        pixels = np.array(img).reshape(-1, 3)

        # Simple k-means-like approach: bin colors
        from collections import Counter

        # Round colors to reduce unique values
        rounded = [(r // 32 * 32, g // 32 * 32, b // 32 * 32) for r, g, b in pixels]
        counter = Counter(rounded)

        return [color for color, _ in counter.most_common(num_colors)]

    def validate_icon(self, icon_path: str) -> Dict:
        """
        Validate a single icon for contrast and accessibility.

        Args:
            icon_path: Path to icon file

        Returns:
            Dict with validation results
        """
        dominant_colors = self.get_dominant_colors(icon_path)

        # Check contrast between dominant colors
        contrasts = []
        for i in range(len(dominant_colors)):
            for j in range(i + 1, len(dominant_colors)):
                ratio = self.get_contrast_ratio(dominant_colors[i], dominant_colors[j])
                contrasts.append({
                    "color1": dominant_colors[i],
                    "color2": dominant_colors[j],
                    "ratio": ratio
                })

        # Check against white and black backgrounds
        white = (255, 255, 255)
        black = (0, 0, 0)

        bg_contrasts = {
            "white": [self.get_contrast_ratio(c, white) for c in dominant_colors],
            "black": [self.get_contrast_ratio(c, black) for c in dominant_colors]
        }

        # Determine pass/fail
        # WCAG AA requires 3:1 for graphics, 4.5:1 for text
        max_contrast = max([c["ratio"] for c in contrasts]) if contrasts else 1.0
        min_white_contrast = min(bg_contrasts["white"])
        min_black_contrast = min(bg_contrasts["black"])

        return {
            "icon_path": icon_path,
            "dominant_colors": dominant_colors,
            "max_internal_contrast": max_contrast,
            "min_contrast_on_white": min_white_contrast,
            "min_contrast_on_black": min_black_contrast,
            "passes_wcag_aa": max_contrast >= 3.0,
            "works_on_white": min_white_contrast >= 3.0,
            "works_on_black": min_black_contrast >= 3.0,
            "recommendations": self._get_recommendations(
                max_contrast, min_white_contrast, min_black_contrast
            )
        }

    def _get_recommendations(self, internal: float, on_white: float, on_black: float) -> List[str]:
        """Generate recommendations based on contrast ratios."""
        recs = []

        if internal < 3.0:
            recs.append("Consider increasing color contrast within the icon")

        if on_white < 3.0:
            recs.append("Icon may not be visible on white backgrounds")

        if on_black < 3.0:
            recs.append("Icon may not be visible on black backgrounds")

        if on_white < 3.0 and on_black < 3.0:
            recs.append("Critical: Icon lacks contrast on both light and dark backgrounds")

        if not recs:
            recs.append("Icon has good contrast and accessibility")

        return recs


if __name__ == "__main__":
    import json

    if len(sys.argv) < 2:
        print("Usage: python validate_contrast.py <icon_path>")
        sys.exit(1)

    if not PIL_AVAILABLE:
        print("Error: Pillow is required. Install with: pip install Pillow numpy")
        sys.exit(1)

    icon_path = sys.argv[1]
    validator = ContrastValidator()
    result = validator.validate_icon(icon_path)

    print(json.dumps(result, indent=2))
