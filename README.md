# CC Skills

Personal collection of custom Claude Code skills.

## Installation

### On Linux/Mac

```bash
# Clone the repository
git clone <your-repo-url> ~/projects/cc-skills

# Create symlink to Claude's plugins directory
ln -s ~/projects/cc-skills ~/.claude/plugins/marketplaces/cc-skills
```

### On Windows

```powershell
# Clone the repository
git clone <your-repo-url> C:\Users\<YourUsername>\projects\cc-skills

# Create junction (symlink equivalent)
mklink /J "%USERPROFILE%\.claude\plugins\marketplaces\cc-skills" "C:\Users\<YourUsername>\projects\cc-skills"
```

## Available Skills

### app-icon-generator

Generate professional app icons for mobile and web applications using algorithmic art templates.

**Features:**
- 20+ algorithmic art templates
- Auto-detects iOS, Android, React Native, Flutter, PWA projects
- Generates all required icon sizes
- Automatic project integration
- Color palette generation
- Accessibility validation
- Preview generation

**Usage:**
```
User: "Create app icons for my project using geometric shapes"
```

## Adding New Skills

1. Create your skill in this directory
2. Update `marketplace.json` to include the new skill
3. Commit and push to GitHub
4. Pull on other computers to sync

## Structure

```
cc-skills/
├── marketplace.json          # Marketplace configuration
├── README.md                 # This file
├── app-icon-generator/       # App icon generation skill
│   ├── SKILL.md
│   ├── scripts/
│   ├── references/
│   └── assets/
└── [future-skills]/          # Add more skills here
```

## License

Private - Personal Use Only
