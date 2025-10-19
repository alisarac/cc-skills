#!/usr/bin/env python3
"""
Organize and place generated icons into project-specific directories.

Handles different project structures (iOS, Android, React Native, Flutter, PWA).
"""

import os
import shutil
import json
from pathlib import Path
from typing import Dict, List


class IconOrganizer:
    """Organize icons into project-specific directories."""

    def __init__(self, project_info: Dict, generated_icons: Dict):
        """
        Initialize organizer.

        Args:
            project_info: Output from detect_project.py
            generated_icons: Output from generate_icons.py
        """
        self.project_info = project_info
        self.generated_icons = generated_icons

    def organize_ios_icons(self) -> List[str]:
        """Copy iOS icons to AppIcon.appiconset directories."""
        if "ios" not in self.project_info.get("paths", {}):
            return []

        ios_paths = self.project_info["paths"]["ios"]
        generated = self.generated_icons.get("ios", [])
        placed = []

        for target_dir in ios_paths:
            target_path = Path(target_dir)
            target_path.mkdir(parents=True, exist_ok=True)

            # Copy all generated icons
            for icon_path in generated:
                icon_file = Path(icon_path)
                dest = target_path / icon_file.name
                shutil.copy2(icon_path, dest)
                placed.append(str(dest))

            # Create/update Contents.json
            self._create_ios_contents_json(target_path)

        return placed

    def _create_ios_contents_json(self, appicon_dir: Path):
        """Create Contents.json for iOS AppIcon.appiconset."""
        images = []

        # Define all required icon entries
        icon_specs = [
            ("Icon-20.png", "iphone", "20x20", "1x"),
            ("Icon-20@2x.png", "iphone", "20x20", "2x"),
            ("Icon-20@3x.png", "iphone", "20x20", "3x"),
            ("Icon-29.png", "iphone", "29x29", "1x"),
            ("Icon-29@2x.png", "iphone", "29x29", "2x"),
            ("Icon-29@3x.png", "iphone", "29x29", "3x"),
            ("Icon-40@2x.png", "iphone", "40x40", "2x"),
            ("Icon-40@3x.png", "iphone", "40x40", "3x"),
            ("Icon-60@2x.png", "iphone", "60x60", "2x"),
            ("Icon-60@3x.png", "iphone", "60x60", "3x"),
            ("Icon-20.png", "ipad", "20x20", "1x"),
            ("Icon-20@2x.png", "ipad", "20x20", "2x"),
            ("Icon-29.png", "ipad", "29x29", "1x"),
            ("Icon-29@2x.png", "ipad", "29x29", "2x"),
            ("Icon-40.png", "ipad", "40x40", "1x"),
            ("Icon-40@2x.png", "ipad", "40x40", "2x"),
            ("Icon-76.png", "ipad", "76x76", "1x"),
            ("Icon-76@2x.png", "ipad", "76x76", "2x"),
            ("Icon-83.5@2x.png", "ipad", "83.5x83.5", "2x"),
            ("Icon-1024.png", "ios-marketing", "1024x1024", "1x"),
        ]

        for filename, idiom, size, scale in icon_specs:
            if (appicon_dir / filename).exists():
                images.append({
                    "filename": filename,
                    "idiom": idiom,
                    "size": size,
                    "scale": scale
                })

        contents = {
            "images": images,
            "info": {
                "version": 1,
                "author": "xcode"
            }
        }

        contents_file = appicon_dir / "Contents.json"
        with open(contents_file, 'w') as f:
            json.dump(contents, f, indent=2)

    def organize_android_icons(self) -> List[str]:
        """Copy Android icons to res/mipmap-* directories."""
        if "android" not in self.project_info.get("paths", {}):
            return []

        android_paths = self.project_info["paths"]["android"]
        generated = self.generated_icons.get("android", [])
        placed = []

        for res_dir in android_paths:
            res_path = Path(res_dir)

            # Copy each density
            for icon_path in generated:
                icon_file = Path(icon_path)
                # Extract density from path (e.g., mipmap-hdpi)
                density_dir = icon_file.parent.name
                target_dir = res_path / density_dir
                target_dir.mkdir(parents=True, exist_ok=True)

                dest = target_dir / "ic_launcher.png"
                shutil.copy2(icon_path, dest)
                placed.append(str(dest))

                # Also create round icon (copy of regular icon)
                dest_round = target_dir / "ic_launcher_round.png"
                shutil.copy2(icon_path, dest_round)
                placed.append(str(dest_round))

        return placed

    def organize_pwa_icons(self) -> List[str]:
        """Copy PWA icons to public/static directories."""
        if "pwa" not in self.project_info.get("paths", {}):
            return []

        pwa_paths = self.project_info["paths"]["pwa"]
        generated = self.generated_icons.get("pwa", [])
        placed = []

        for target_dir in pwa_paths:
            target_path = Path(target_dir)
            target_path.mkdir(parents=True, exist_ok=True)

            # Copy all generated icons
            for icon_path in generated:
                icon_file = Path(icon_path)
                dest = target_path / icon_file.name
                shutil.copy2(icon_path, dest)
                placed.append(str(dest))

            # Update or create manifest.json
            self._update_pwa_manifest(target_path)

        return placed

    def _update_pwa_manifest(self, public_dir: Path):
        """Create or update PWA manifest.json."""
        manifest_file = public_dir / "manifest.json"

        # Read existing manifest or create new
        if manifest_file.exists():
            with open(manifest_file, 'r') as f:
                manifest = json.load(f)
        else:
            manifest = {
                "name": "App Name",
                "short_name": "App",
                "theme_color": "#000000",
                "background_color": "#ffffff",
                "display": "standalone",
                "scope": "/",
                "start_url": "/"
            }

        # Update icons array
        manifest["icons"] = [
            {
                "src": "favicon-16x16.png",
                "sizes": "16x16",
                "type": "image/png"
            },
            {
                "src": "favicon-32x32.png",
                "sizes": "32x32",
                "type": "image/png"
            },
            {
                "src": "android-chrome-192x192.png",
                "sizes": "192x192",
                "type": "image/png"
            },
            {
                "src": "android-chrome-512x512.png",
                "sizes": "512x512",
                "type": "image/png"
            }
        ]

        with open(manifest_file, 'w') as f:
            json.dump(manifest, f, indent=2)

    def organize_all(self) -> Dict[str, List[str]]:
        """
        Organize all icons into their respective directories.

        Returns:
            Dict mapping platforms to lists of placed icon paths
        """
        result = {}

        if "ios" in self.generated_icons:
            result["ios"] = self.organize_ios_icons()

        if "android" in self.generated_icons:
            result["android"] = self.organize_android_icons()

        if "pwa" in self.generated_icons:
            result["pwa"] = self.organize_pwa_icons()

        return result


if __name__ == "__main__":
    import sys

    if len(sys.argv) < 3:
        print("Usage: python organize_icons.py <project_info_json> <generated_icons_json>")
        sys.exit(1)

    with open(sys.argv[1], 'r') as f:
        project_info = json.load(f)

    with open(sys.argv[2], 'r') as f:
        generated_icons = json.load(f)

    organizer = IconOrganizer(project_info, generated_icons)
    result = organizer.organize_all()

    print(json.dumps(result, indent=2))
