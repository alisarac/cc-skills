#!/usr/bin/env python3
"""
Backup existing app icons before replacement.

Creates timestamped backups to allow easy restoration.
"""

import os
import shutil
from pathlib import Path
from datetime import datetime
from typing import List


class IconBackup:
    """Backup existing app icons."""

    def __init__(self, root_path: str = "."):
        self.root_path = Path(root_path).resolve()
        self.backup_dir = self.root_path / ".icon_backups"

    def backup(self, icon_paths: List[str]) -> str:
        """
        Backup a list of icon files.

        Args:
            icon_paths: List of file paths to backup

        Returns:
            Path to the backup directory created
        """
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        backup_path = self.backup_dir / f"backup_{timestamp}"
        backup_path.mkdir(parents=True, exist_ok=True)

        backed_up_count = 0

        for icon_path in icon_paths:
            icon_file = Path(icon_path)
            if not icon_file.exists():
                continue

            # Preserve directory structure relative to root
            try:
                relative_path = icon_file.relative_to(self.root_path)
            except ValueError:
                # If file is outside root, just use the filename
                relative_path = icon_file.name

            # Create backup location
            backup_file = backup_path / relative_path
            backup_file.parent.mkdir(parents=True, exist_ok=True)

            # Copy file
            shutil.copy2(icon_file, backup_file)
            backed_up_count += 1

        # Create a manifest file
        manifest = backup_path / "BACKUP_MANIFEST.txt"
        with open(manifest, "w") as f:
            f.write(f"Icon Backup - {timestamp}\n")
            f.write(f"=" * 50 + "\n\n")
            f.write(f"Total files backed up: {backed_up_count}\n\n")
            f.write("Files:\n")
            for icon_path in icon_paths:
                if Path(icon_path).exists():
                    f.write(f"  - {icon_path}\n")

        return str(backup_path)

    def restore(self, backup_name: str) -> int:
        """
        Restore icons from a backup.

        Args:
            backup_name: Name of the backup folder (e.g., "backup_20250119_143022")

        Returns:
            Number of files restored
        """
        backup_path = self.backup_dir / backup_name
        if not backup_path.exists():
            raise ValueError(f"Backup not found: {backup_name}")

        restored_count = 0

        # Restore all files from backup
        for backup_file in backup_path.rglob("*"):
            if backup_file.is_file() and backup_file.name != "BACKUP_MANIFEST.txt":
                # Get relative path
                relative_path = backup_file.relative_to(backup_path)
                # Restore to original location
                original_file = self.root_path / relative_path
                original_file.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(backup_file, original_file)
                restored_count += 1

        return restored_count

    def list_backups(self) -> List[str]:
        """List all available backups."""
        if not self.backup_dir.exists():
            return []

        backups = [d.name for d in self.backup_dir.iterdir() if d.is_dir()]
        return sorted(backups, reverse=True)  # Most recent first


if __name__ == "__main__":
    import sys
    import json

    if len(sys.argv) < 2:
        print("Usage: python backup_icons.py <command> [args]")
        print("\nCommands:")
        print("  backup <icon_paths_json>  - Backup icon files")
        print("  restore <backup_name>     - Restore from backup")
        print("  list                      - List available backups")
        sys.exit(1)

    command = sys.argv[1]
    backup = IconBackup()

    if command == "backup":
        if len(sys.argv) < 3:
            print("Error: Please provide icon paths as JSON array")
            sys.exit(1)
        icon_paths = json.loads(sys.argv[2])
        backup_path = backup.backup(icon_paths)
        print(f"Backup created: {backup_path}")

    elif command == "restore":
        if len(sys.argv) < 3:
            print("Error: Please provide backup name")
            sys.exit(1)
        backup_name = sys.argv[2]
        count = backup.restore(backup_name)
        print(f"Restored {count} files from {backup_name}")

    elif command == "list":
        backups = backup.list_backups()
        if not backups:
            print("No backups found")
        else:
            print("Available backups:")
            for b in backups:
                print(f"  - {b}")

    else:
        print(f"Unknown command: {command}")
        sys.exit(1)
