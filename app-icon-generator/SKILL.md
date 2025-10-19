---
name: app-icon-generator
description: Generate professional app icons for mobile and web applications using algorithmic art templates. Creates all required icon sizes for iOS, Android, and PWA platforms with automatic project integration. Use when user requests app icons, mobile icon generation, or needs to create icon sets for their project. Integrates with the algorithmic-art skill for creating beautiful, customizable designs.
---

# App Icon Generator

## Overview

Generate complete sets of professional app icons for iOS, Android, and Progressive Web Apps using algorithmic art. Create icons in all required sizes (from 16x16 to 1024x1024), automatically detect project type, backup existing icons, and integrate new icons directly into project directories.

## When to Use This Skill

Use the app-icon-generator skill when users request:
- "Create app icons for my project"
- "Generate icons for iOS and Android"
- "I need a new app icon with [design description]"
- "Make me professional app icons using [geometric/gradient/etc] design"
- Icon generation for React Native, Flutter, Cordova, or native mobile projects
- PWA manifest icons and favicons

## Core Capabilities

### 1. Project Detection and Analysis

Automatically detect the project type and locate icon directories:

```bash
python scripts/detect_project.py /path/to/project
```

Detects:
- iOS (Xcode projects with Assets.xcassets)
- Android (Gradle projects with res/mipmap-*)
- React Native (package.json with react-native)
- Flutter (pubspec.yaml with flutter)
- PWA/Web (manifest.json or public/)
- Cordova/Ionic projects

**Output**: JSON with project type, icon paths, and existing icon locations.

### 2. Icon Backup

Before replacing icons, create timestamped backups:

```bash
python scripts/backup_icons.py backup '["path/to/icon1.png", "path/to/icon2.png"]'
```

**Restore from backup**:
```bash
python scripts/backup_icons.py restore backup_20250119_143022
```

**List available backups**:
```bash
python scripts/backup_icons.py list
```

Backups stored in `.icon_backups/` with manifest file.

### 3. Algorithmic Art Icon Generation

Generate icons using p5.js templates:

```bash
python scripts/generate_icons.py template.js /output/dir ios,android,pwa 42
```

**Parameters**:
- `template.js`: P5.js code file (from assets/templates/ or custom)
- `/output/dir`: Where to save generated icons
- `ios,android,pwa`: Platforms (comma-separated, default: all)
- `42`: Random seed for reproducible generation (default: 42)

**Output**: Icons generated at all required sizes for each platform.

### 4. Icon Organization

Place generated icons into project directories:

```bash
python scripts/organize_icons.py project_info.json generated_icons.json
```

**Functions**:
- Copies icons to correct platform-specific directories
- Creates/updates iOS Contents.json
- Creates/updates Android adaptive icon XML
- Creates/updates PWA manifest.json
- Maintains proper naming conventions

### 5. Validation and Preview

**Validate color contrast**:
```bash
python scripts/validate_contrast.py icon.png
```

Checks:
- Contrast ratios (WCAG AA compliance)
- Visibility on white/black backgrounds
- Dominant colors
- Accessibility recommendations

**Generate preview**:
```bash
python scripts/preview_generator.py icons.json preview.html
```

Creates HTML preview showing icons at various sizes and backgrounds.

### 6. Color Palette Generation

Generate harmonious color schemes:

```bash
# Generate all color schemes from base color
python scripts/color_palette.py "#4ECDC4"

# List popular palettes
python scripts/color_palette.py list

# Get specific palette
python scripts/color_palette.py get vibrant
```

**Schemes**: complementary, analogous, triadic, split-complementary, tetradic, monochromatic

### 7. Light/Dark Mode Variants

Create icon variants optimized for different appearance modes:

```bash
# Single icon
python scripts/export_variants.py icon.png dark

# Batch processing
python scripts/export_variants.py batch icons.json all
```

**Variant types**: dark, light, inverted, all

## Workflow

### Complete Icon Generation Workflow

Follow these steps to generate and integrate app icons:

#### Step 1: Understand Requirements

Ask user:
- What style/design do they want? (geometric, gradient, abstract, etc.)
- What colors or color scheme?
- Do they want to interactively refine the design?
- Which platforms? (iOS, Android, PWA, or all)

#### Step 2: Detect Project Structure

```python
import subprocess
import json

result = subprocess.run(
    ['python3', 'scripts/detect_project.py', '/path/to/project'],
    capture_output=True,
    text=True
)
project_info = json.loads(result.stdout)
```

Review detected project types and existing icons.

#### Step 3: Backup Existing Icons

If existing icons found:

```python
if project_info['existing_icons']:
    subprocess.run([
        'python3', 'scripts/backup_icons.py', 'backup',
        json.dumps(project_info['existing_icons'])
    ])
```

Inform user that backup created in `.icon_backups/`.

#### Step 4: Choose or Customize Template

**Available templates** (in `assets/templates/`):

**Basic (1-4)**:
1. `geometric.js` - Clean geometric shapes (circles, squares, triangles, hexagons)
2. `gradient.js` - Smooth gradients (linear, radial, angular, mesh)
3. `organic.js` - Flowing organic shapes using Perlin noise
4. `particles.js` - Particle systems with connections

**Modern (5-12)**:
5. `letterform.js` - Stylized monograms/initials
6. `abstract_shapes.js` - Bold geometric with depth and shadows
7. `concentric.js` - Concentric circles/rings
8. `radial.js` - Radial/sunburst patterns
9. `mesh_gradient.js` - Modern blob/mesh gradients
10. `glassmorphism.js` - Frosted glass effect
11. `neumorphism.js` - Soft UI with subtle shadows
12. `duotone.js` - Two-color graphic designs

**Visual/Themed (13-20)**:
13. `isometric.js` - 3D isometric compositions
14. `line_art.js` - Minimalist line-based designs
15. `noise_texture.js` - Textures on solid backgrounds
16. `glitch.js` - Digital glitch aesthetics
17. `waves.js` - Flowing wave patterns
18. `mountains.js` - Landscape silhouettes
19. `circuit.js` - Circuit board patterns
20. `crystalline.js` - Faceted crystal/gem shapes

**Selection guidance**:
- Show user 2-3 template suggestions based on their description
- Explain customization options (colors, counts, effects)
- Offer to use color palette generator for harmonious colors

#### Step 5: Customize Template

Load template and modify config section. Example:

```javascript
// In geometric.js
const config = {
  colors: {
    primary: '#4ECDC4',    // User's brand color
    secondary: '#45B7D1',
    accent: '#FF6B6B',
    background: '#FFFFFF'
  },
  shapes: {
    type: 'circles',
    count: 3,
    rotation: 0,
    scale: 0.8
  },
  style: {
    strokeWeight: 0,
    strokeColor: '#000000',
    fillOpacity: 255
  }
};
```

Save customized template to temporary file.

#### Step 6: Generate Icons

```python
result = subprocess.run([
    'python3', 'scripts/generate_icons.py',
    'custom_template.js',
    '/tmp/icon_output',
    'ios,android,pwa',
    '42'  # Seed for reproducibility
], capture_output=True, text=True)

generated_icons = json.loads(result.stdout)
```

**Note**: Requires Playwright or Puppeteer for rendering. If not installed:
- Playwright: `pip install playwright && playwright install chromium`
- Puppeteer: `npm install -g puppeteer`

#### Step 7: Validate Icons

Check contrast and accessibility:

```python
# Validate a sample icon
subprocess.run([
    'python3', 'scripts/validate_contrast.py',
    generated_icons['ios'][0]
])
```

If contrast issues, suggest adjustments to colors.

#### Step 8: Generate Preview

Create HTML preview for user review:

```python
subprocess.run([
    'python3', 'scripts/preview_generator.py',
    json.dumps(generated_icons),
    'icon_preview.html'
])
```

Open preview in browser or show to user. Ask for approval or adjustments.

#### Step 9: Organize Icons into Project

Once approved:

```python
subprocess.run([
    'python3', 'scripts/organize_icons.py',
    'project_info.json',
    'generated_icons.json'
])
```

This copies icons to:
- iOS: `Assets.xcassets/AppIcon.appiconset/` (with Contents.json)
- Android: `res/mipmap-*/` (with adaptive icon XML)
- PWA: `public/` or `static/` (with updated manifest.json)

#### Step 10: Create Variants (Optional)

If user wants light/dark mode variants:

```python
subprocess.run([
    'python3', 'scripts/export_variants.py',
    'batch',
    'generated_icons.json',
    'all'
])
```

#### Step 11: Summary

Provide summary:
- Number of icons generated
- Platforms covered
- Location of backup (if created)
- Next steps (rebuild app, test on device, etc.)

## Interactive Design Mode

When user wants to interactively refine the design:

1. **Initial generation**: Create first version using selected template
2. **Preview**: Show HTML preview
3. **Iteration loop**:
   - Ask: "What would you like to change? (colors, shapes, size, style)"
   - Apply changes to template config
   - Regenerate with same seed (for consistency)
   - Show new preview
   - Repeat until satisfied
4. **Finalize**: Proceed to organize icons into project

## Color Selection Guidance

Help users choose colors:

1. **Ask about brand**: "Do you have brand colors?"
   - If yes: Use provided colors
   - If no: Proceed to suggestions

2. **Industry/mood**: "What industry or mood? (tech, creative, professional, playful, etc.)"
   - Use `color_palette.py` to suggest palettes
   - Show examples from `assets/color_palettes.json`

3. **Generate schemes**:
   ```bash
   python scripts/color_palette.py "#UserProvidedColor"
   ```
   Show complementary, analogous, triadic options

4. **Validate accessibility**:
   - Ensure contrast ratios
   - Test on light/dark backgrounds
   - Consider colorblind-safe palettes

## References

### Icon Specifications

See `references/icon_specifications.md` for complete details on:
- Required sizes for each platform
- Format requirements
- Safe zones and margins
- Platform-specific guidelines

Use grep search pattern: `grep -n "iOS Icon Sizes" references/icon_specifications.md`

### Design Guidelines

See `references/design_guidelines.md` for professional design best practices:
- Core design principles (simplicity, memorability, scalability)
- Color psychology and theory
- Shape and composition
- Platform-specific considerations
- Accessibility requirements

Use grep search pattern: `grep -n "Core Design Principles" references/design_guidelines.md`

### Project Structures

See `references/project_structures.md` for directory patterns of different frameworks:
- iOS/Xcode structure
- Android/Gradle structure
- React Native conventions
- Flutter conventions
- PWA/Web patterns

Use grep search pattern: `grep -n "iOS.*Project Structure" references/project_structures.md`

### Color Theory

See `references/color_theory.md` for color harmony and usage:
- Color wheel basics
- Harmony schemes (complementary, analogous, etc.)
- Color psychology by industry
- Contrast and accessibility
- Colorblind considerations

Use grep search pattern: `grep -n "Color Harmony Schemes" references/color_theory.md`

### Trending Styles

See `references/trending_styles.md` for current design trends:
- Top trends 2024-2025
- Platform-specific trends (iOS, Android Material You)
- Industry-specific trends
- Future predictions

Use grep search pattern: `grep -n "Current Top Trends" references/trending_styles.md`

## Tips and Best Practices

### Template Customization

All templates have a `config` object at the top. Key customization areas:

**Colors**:
```javascript
colors: {
  background: '#FFFFFF',
  primary: '#4ECDC4',
  // ... more colors
}
```

**Counts/Sizes**:
```javascript
shapes: {
  count: 3,        // Number of elements
  size: 0.6,       // Relative size (0-1)
  // ... more properties
}
```

**Effects**:
```javascript
style: {
  strokeWeight: 2,
  shadows: true,
  opacity: 180
}
```

### Seed Management

Use the same seed for consistency:
- Same seed = identical output (reproducible)
- Different seed = variation with same style
- Increment seed to explore variations: 42, 43, 44, etc.

### Performance

Icon generation can be slow (especially for many sizes):
- Be patient, generating 20+ icons takes time
- Rendering requires headless browser (Playwright/Puppeteer)
- Consider generating fewer platforms first for quick preview
- Use lower resolution for initial tests, full resolution for final

### Common Issues

**Playwright/Puppeteer not installed**:
```bash
# Playwright
pip install playwright
playwright install chromium

# Puppeteer
npm install -g puppeteer
```

**Icons don't render**:
- Check p5.js template syntax
- Verify draw() function exists
- Check browser console for errors

**Low contrast warnings**:
- Adjust colors to increase contrast
- Use color_palette.py for better combinations
- Reference color_theory.md for accessible colors

**Icons not placed in project**:
- Verify project detection found correct paths
- Check write permissions
- Ensure directory structure matches expected pattern

## Example Usage Scenarios

### Scenario 1: New iOS App

**User**: "Create app icons for my new iOS app. I want something modern with blue colors."

**Steps**:
1. Detect project: `detect_project.py`
2. Suggest templates: mesh_gradient, glassmorphism, geometric
3. User chooses mesh_gradient
4. Generate color palette from blue: `color_palette.py "#0066CC"`
5. Customize mesh_gradient template with colors
6. Generate icons: platform=ios only
7. Validate contrast
8. Show preview
9. Organize into Xcode Assets.xcassets
10. Done!

### Scenario 2: Cross-Platform React Native

**User**: "I need icons for my React Native app, both iOS and Android. Make something with geometric shapes."

**Steps**:
1. Detect React Native project
2. Find both ios/ and android/ directories
3. Backup existing icons (if any)
4. Show geometric template
5. Customize colors, shapes (user wants triangles)
6. Generate for ios,android platforms
7. Validate and preview
8. Organize into both platform directories
9. Update Contents.json and Android XML
10. Provide summary with file locations

### Scenario 3: PWA with Custom Design

**User**: "Create a PWA icon with a gradient sunset and waves."

**Steps**:
1. Detect PWA (manifest.json found)
2. Combine templates: Use gradient + waves
3. Create custom template merging both
4. User provides color palette (sunset colors)
5. Generate PWA sizes (16x16 to 512x512)
6. Create favicon.ico separately
7. Update manifest.json with icon entries
8. Show preview across sizes
9. Done!

## Resources

### scripts/

Executable Python scripts for icon generation workflow:

- `detect_project.py` - Detect project type and icon locations
- `backup_icons.py` - Backup and restore existing icons
- `generate_icons.py` - Generate icons from p5.js templates
- `organize_icons.py` - Place icons in project directories
- `validate_contrast.py` - Check accessibility and contrast
- `preview_generator.py` - Create HTML previews
- `color_palette.py` - Generate color schemes
- `export_variants.py` - Create light/dark mode variants

All scripts can be executed directly or called via subprocess.

### references/

Comprehensive documentation loaded as needed:

- `icon_specifications.md` - Complete size and format requirements
- `design_guidelines.md` - Professional design best practices
- `project_structures.md` - Framework directory patterns
- `color_theory.md` - Color harmony and psychology
- `trending_styles.md` - Current design trends (2024-2025)

Use grep patterns to find specific sections quickly.

### assets/

Templates and resources used in output:

**templates/** - 20 p5.js algorithmic art templates:
- Basic: geometric, gradient, organic, particles
- Modern: letterform, abstract_shapes, concentric, radial, mesh_gradient, glassmorphism, neumorphism, duotone
- Visual/Themed: isometric, line_art, noise_texture, glitch, waves, mountains, circuit, crystalline

**color_palettes.json** - Professional color palette library:
- Professional palettes (vibrant, pastel, corporate, etc.)
- Industry palettes (tech, health, finance, etc.)
- Gradient palettes
- Monochrome palettes
- Seasonal palettes
- Accessibility-friendly palettes

Access templates from `assets/templates/*.js` and modify as needed for each user's requirements.
