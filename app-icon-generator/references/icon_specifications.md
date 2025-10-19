# App Icon Specifications

Complete reference for required icon sizes and formats across all major platforms.

## iOS Icon Sizes

### iPhone

| Size (pt) | @1x | @2x | @3x | Usage |
|-----------|-----|-----|-----|-------|
| 20x20 | 20px | 40px | 60px | Notification |
| 29x29 | 29px | 58px | 87px | Settings |
| 40x40 | - | 80px | 120px | Spotlight |
| 60x60 | - | 120px | 180px | App Icon |

### iPad

| Size (pt) | @1x | @2x | Usage |
|-----------|-----|-----|-------|
| 20x20 | 20px | 40px | Notification |
| 29x29 | 29px | 58px | Settings |
| 40x40 | 40px | 80px | Spotlight |
| 76x76 | 76px | 152px | App Icon |
| 83.5x83.5 | - | 167px | iPad Pro App Icon |

### App Store

| Size | Usage |
|------|-------|
| 1024x1024 | App Store listing |

### iOS Icon Requirements

- **Format**: PNG
- **Color Space**: sRGB or Display P3
- **No alpha channel**: Icons must be opaque
- **No rounded corners**: iOS applies corners automatically
- **Design for square**: Full bleed to edges

## Android Icon Sizes

### Launcher Icons

| Density | Scale | Size | Directory |
|---------|-------|------|-----------|
| mdpi | 1.0x | 48x48 | mipmap-mdpi |
| hdpi | 1.5x | 72x72 | mipmap-hdpi |
| xhdpi | 2.0x | 96x96 | mipmap-xhdpi |
| xxhdpi | 3.0x | 144x144 | mipmap-xxhdpi |
| xxxhdpi | 4.0x | 192x192 | mipmap-xxxhdpi |

### Adaptive Icons (Android 8.0+)

Android 8.0+ uses adaptive icons with separate layers:

- **Foreground Layer**: 108x108dp (with 18dp safe zone)
- **Background Layer**: 108x108dp
- **Safe Zone**: 72x72dp (center area always visible)

### Android Icon Requirements

- **Format**: PNG (32-bit)
- **Safe Zone**: Keep important content within 72x72dp center
- **Shapes**: Android applies various shapes (circle, squircle, rounded square)
- **Naming**:
  - Regular: `ic_launcher.png`
  - Round: `ic_launcher_round.png`

## Web/PWA Icon Sizes

### Favicon

| Size | Filename | Usage |
|------|----------|-------|
| 16x16 | favicon-16x16.png | Browser tab |
| 32x32 | favicon-32x32.png | Browser tab (retina) |
| 48x48 | favicon-48x48.png | Windows taskbar |

### Apple Touch Icons

| Size | Filename | Usage |
|------|----------|-------|
| 180x180 | apple-touch-icon.png | iOS Safari bookmark |
| 152x152 | apple-touch-icon-152x152.png | iPad |
| 120x120 | apple-touch-icon-120x120.png | iPhone |

### Android Chrome

| Size | Filename | Usage |
|------|----------|-------|
| 192x192 | android-chrome-192x192.png | Android homescreen |
| 512x512 | android-chrome-512x512.png | Splash screen |

### General Manifest Icons

| Size | Usage |
|------|-------|
| 72x72 | Low-res devices |
| 96x96 | Medium-res devices |
| 128x128 | High-res devices |
| 144x144 | Very high-res devices |
| 256x256 | Extra high-res |
| 512x512 | Maximum size |

### PWA/Web Icon Requirements

- **Format**: PNG (with alpha for transparency)
- **purpose**: Can specify "any", "maskable", or "monochrome"
- **Maskable Icons**: Design within safe zone (80% of total area)

## React Native

React Native projects typically need both iOS and Android icons:

- **iOS**: Place in `ios/[ProjectName]/Images.xcassets/AppIcon.appiconset/`
- **Android**: Place in `android/app/src/main/res/mipmap-*/`

## Flutter

Flutter projects need platform-specific icons:

- **iOS**: `ios/Runner/Assets.xcassets/AppIcon.appiconset/`
- **Android**: `android/app/src/main/res/mipmap-*/`

Can also use `flutter_launcher_icons` package for automated generation.

## Design Guidelines

### Safe Zone Margins

- **iOS**: No specific safe zone (full bleed), but avoid critical content at edges
- **Android**: 18dp margin on 108dp icon (leaves 72dp safe zone)
- **PWA Maskable**: 10% margin (80% safe zone)

### Visual Weight

- Keep visual elements centered
- Balance negative space
- Test at smallest size (16x16 or 20x20)

### Scalability

- Icons must be recognizable at all sizes
- Simplify details for small sizes
- Use bold, clear shapes
- Avoid thin lines (<2px at base size)

### Color Considerations

- Test on light and dark backgrounds
- Ensure sufficient contrast (WCAG AA: 3:1 minimum)
- Avoid pure white or pure black (use near-white/near-black)
- Consider colorblind accessibility

## Platform-Specific Design Languages

### iOS

- **Style**: Minimalist, clean
- **Shadows**: Subtle, realistic
- **Gradients**: Common, smooth
- **Grid**: Circular or rounded square base

### Android Material Design

- **Style**: Bold, graphic, intentional
- **Shadows**: Long shadows (historically)
- **Colors**: Vibrant, meaningful
- **Grid**: Keyline shapes (circle, square, vertical/horizontal rectangles)

### Web/PWA

- **Style**: Flexible, brand-focused
- **Considerations**: Must work at very small sizes (favicon)
- **Transparency**: Supported (unlike iOS)

## Common Mistakes to Avoid

1. **Text in icons**: Rarely readable at small sizes
2. **Too much detail**: Simplify for scalability
3. **Low contrast**: Icons disappear on certain backgrounds
4. **Inconsistent style**: Icons should feel cohesive across sizes
5. **Ignoring safe zones**: Content gets cropped on Android
6. **Not testing**: Always preview at actual sizes

## Testing Checklist

- [ ] Preview at 16x16 (smallest size)
- [ ] Test on white background
- [ ] Test on black background
- [ ] Test on colored backgrounds
- [ ] Verify safe zones (Android, PWA)
- [ ] Check contrast ratios
- [ ] View on actual devices
- [ ] Test both light and dark modes
