#!/usr/bin/env python3
"""
Detect project type and structure for app icon generation.

Supports:
- iOS (Xcode projects)
- Android (Gradle projects)
- React Native
- Flutter
- Cordova/Ionic
- Progressive Web Apps
"""

import os
import json
from pathlib import Path
from typing import Dict, List, Optional


class ProjectDetector:
    """Detect project type and relevant paths for icon generation."""

    def __init__(self, root_path: str = "."):
        self.root_path = Path(root_path).resolve()

    def detect(self) -> Dict:
        """
        Detect project type and return configuration.

        Returns:
            Dict containing:
                - type: List of detected project types
                - paths: Dict of platform-specific paths for icon placement
                - existing_icons: List of existing icon paths
        """
        result = {
            "type": [],
            "paths": {},
            "existing_icons": []
        }

        # Detect iOS
        ios_info = self._detect_ios()
        if ios_info:
            result["type"].append("ios")
            result["paths"]["ios"] = ios_info["paths"]
            result["existing_icons"].extend(ios_info["existing"])

        # Detect Android
        android_info = self._detect_android()
        if android_info:
            result["type"].append("android")
            result["paths"]["android"] = android_info["paths"]
            result["existing_icons"].extend(android_info["existing"])

        # Detect React Native
        if self._detect_react_native():
            result["type"].append("react-native")

        # Detect Flutter
        flutter_info = self._detect_flutter()
        if flutter_info:
            result["type"].append("flutter")
            result["paths"]["flutter"] = flutter_info["paths"]
            result["existing_icons"].extend(flutter_info["existing"])

        # Detect PWA/Web
        pwa_info = self._detect_pwa()
        if pwa_info:
            result["type"].append("pwa")
            result["paths"]["pwa"] = pwa_info["paths"]
            result["existing_icons"].extend(pwa_info["existing"])

        return result

    def _detect_ios(self) -> Optional[Dict]:
        """Detect iOS Xcode project."""
        # Look for .xcodeproj or .xcworkspace
        xcodeproj = list(self.root_path.rglob("*.xcodeproj"))
        xcworkspace = list(self.root_path.rglob("*.xcworkspace"))

        if not xcodeproj and not xcworkspace:
            return None

        # Find Assets.xcassets
        assets_paths = list(self.root_path.rglob("Assets.xcassets"))
        appicon_paths = []
        existing = []

        for assets_path in assets_paths:
            appicon = assets_path / "AppIcon.appiconset"
            if appicon.exists():
                appicon_paths.append(str(appicon))
                # Find existing icons
                existing.extend([str(p) for p in appicon.glob("*.png")])

        return {
            "paths": appicon_paths,
            "existing": existing
        }

    def _detect_android(self) -> Optional[Dict]:
        """Detect Android project."""
        # Look for build.gradle or settings.gradle
        gradle_files = list(self.root_path.rglob("build.gradle")) + \
                      list(self.root_path.rglob("build.gradle.kts"))

        if not gradle_files:
            return None

        # Find res directories
        res_paths = []
        existing = []

        for gradle in gradle_files:
            # Look for src/main/res
            res_candidates = gradle.parent.rglob("src/main/res")
            for res in res_candidates:
                if res.is_dir():
                    res_paths.append(str(res))
                    # Find existing mipmap icons
                    for mipmap in res.glob("mipmap-*"):
                        if mipmap.is_dir():
                            existing.extend([str(p) for p in mipmap.glob("ic_launcher*.png")])

        return {
            "paths": res_paths,
            "existing": existing
        } if res_paths else None

    def _detect_react_native(self) -> bool:
        """Detect React Native project."""
        package_json = self.root_path / "package.json"
        if package_json.exists():
            try:
                with open(package_json) as f:
                    data = json.load(f)
                    deps = {**data.get("dependencies", {}), **data.get("devDependencies", {})}
                    return "react-native" in deps
            except:
                pass
        return False

    def _detect_flutter(self) -> Optional[Dict]:
        """Detect Flutter project."""
        pubspec = self.root_path / "pubspec.yaml"
        if not pubspec.exists():
            return None

        # Flutter Android icons
        android_res = self.root_path / "android" / "app" / "src" / "main" / "res"
        # Flutter iOS icons
        ios_assets = list(self.root_path.glob("ios/Runner/Assets.xcassets"))

        paths = []
        existing = []

        if android_res.exists():
            paths.append(str(android_res))
            for mipmap in android_res.glob("mipmap-*"):
                if mipmap.is_dir():
                    existing.extend([str(p) for p in mipmap.glob("ic_launcher*.png")])

        for assets in ios_assets:
            appicon = assets / "AppIcon.appiconset"
            if appicon.exists():
                paths.append(str(appicon))
                existing.extend([str(p) for p in appicon.glob("*.png")])

        return {
            "paths": paths,
            "existing": existing
        } if paths else None

    def _detect_pwa(self) -> Optional[Dict]:
        """Detect PWA/Web project."""
        # Look for manifest.json or public directory
        manifests = list(self.root_path.rglob("manifest.json")) + \
                   list(self.root_path.rglob("site.webmanifest"))

        public_dirs = [
            self.root_path / "public",
            self.root_path / "static",
            self.root_path / "www",
            self.root_path / "dist"
        ]

        existing_dirs = [d for d in public_dirs if d.exists()]

        if not manifests and not existing_dirs:
            return None

        paths = [str(d) for d in existing_dirs]
        existing = []

        # Find existing icons
        for dir in existing_dirs:
            existing.extend([str(p) for p in dir.glob("favicon*.ico")])
            existing.extend([str(p) for p in dir.glob("favicon*.png")])
            existing.extend([str(p) for p in dir.glob("apple-touch-icon*.png")])
            existing.extend([str(p) for p in dir.glob("icon-*.png")])

        return {
            "paths": paths,
            "existing": existing
        }


if __name__ == "__main__":
    import sys

    path = sys.argv[1] if len(sys.argv) > 1 else "."
    detector = ProjectDetector(path)
    result = detector.detect()

    print(json.dumps(result, indent=2))
