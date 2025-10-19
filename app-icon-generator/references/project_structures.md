# Project Structure Patterns

Directory patterns for different mobile frameworks and how to organize app icons.

## iOS (Native)

### Xcode Project Structure

```
MyApp/
├── MyApp.xcodeproj/
├── MyApp/
│   ├── Assets.xcassets/
│   │   ├── AppIcon.appiconset/
│   │   │   ├── Contents.json
│   │   │   ├── Icon-20.png
│   │   │   ├── Icon-20@2x.png
│   │   │   ├── Icon-20@3x.png
│   │   │   ├── Icon-29.png
│   │   │   ├── Icon-29@2x.png
│   │   │   ├── Icon-29@3x.png
│   │   │   ├── Icon-40@2x.png
│   │   │   ├── Icon-40@3x.png
│   │   │   ├── Icon-60@2x.png
│   │   │   ├── Icon-60@3x.png
│   │   │   ├── Icon-76.png
│   │   │   ├── Icon-76@2x.png
│   │   │   ├── Icon-83.5@2x.png
│   │   │   └── Icon-1024.png
│   │   └── [Other asset catalogs]
│   ├── Info.plist
│   └── [Source files]
└── [Other project files]
```

### Contents.json Format

```json
{
  "images": [
    {
      "filename": "Icon-20@2x.png",
      "idiom": "iphone",
      "size": "20x20",
      "scale": "2x"
    },
    ...
  ],
  "info": {
    "version": 1,
    "author": "xcode"
  }
}
```

### Detection Patterns

- Look for `*.xcodeproj` or `*.xcworkspace`
- Find `Assets.xcassets/AppIcon.appiconset/`
- Check for `Info.plist`

## Android (Native)

### Android Studio Project Structure

```
MyApp/
├── app/
│   ├── src/
│   │   └── main/
│   │       ├── res/
│   │       │   ├── mipmap-mdpi/
│   │       │   │   ├── ic_launcher.png
│   │       │   │   └── ic_launcher_round.png
│   │       │   ├── mipmap-hdpi/
│   │       │   │   ├── ic_launcher.png
│   │       │   │   └── ic_launcher_round.png
│   │       │   ├── mipmap-xhdpi/
│   │       │   │   ├── ic_launcher.png
│   │       │   │   └── ic_launcher_round.png
│   │       │   ├── mipmap-xxhdpi/
│   │       │   │   ├── ic_launcher.png
│   │       │   │   └── ic_launcher_round.png
│   │       │   ├── mipmap-xxxhdpi/
│   │       │   │   ├── ic_launcher.png
│   │       │   │   └── ic_launcher_round.png
│   │       │   ├── mipmap-anydpi-v26/
│   │       │   │   └── ic_launcher.xml (adaptive icon)
│   │       │   └── [Other resources]
│   │       ├── AndroidManifest.xml
│   │       └── [Source files]
│   └── build.gradle
├── gradle/
├── build.gradle
└── settings.gradle
```

### Adaptive Icon XML (Android 8.0+)

```xml
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background"/>
    <foreground android:drawable="@drawable/ic_launcher_foreground"/>
</adaptive-icon>
```

### Detection Patterns

- Look for `build.gradle` or `build.gradle.kts`
- Find `src/main/res/mipmap-*/`
- Check for `AndroidManifest.xml`

## React Native

### React Native Project Structure

```
MyApp/
├── android/
│   └── app/
│       └── src/
│           └── main/
│               └── res/
│                   ├── mipmap-mdpi/
│                   ├── mipmap-hdpi/
│                   ├── mipmap-xhdpi/
│                   ├── mipmap-xxhdpi/
│                   └── mipmap-xxxhdpi/
├── ios/
│   └── MyApp/
│       └── Images.xcassets/
│           └── AppIcon.appiconset/
├── package.json
├── app.json
└── [Source files]
```

### package.json Indicators

```json
{
  "name": "my-app",
  "dependencies": {
    "react-native": "^0.72.0"
  }
}
```

### Detection Patterns

- Check for `package.json` with `react-native` dependency
- Look for both `android/` and `ios/` directories
- Find `app.json` or `app.config.js`

## Flutter

### Flutter Project Structure

```
my_app/
├── android/
│   └── app/
│       └── src/
│           └── main/
│               └── res/
│                   ├── mipmap-mdpi/
│                   ├── mipmap-hdpi/
│                   ├── mipmap-xhdpi/
│                   ├── mipmap-xxhdpi/
│                   └── mipmap-xxxhdpi/
├── ios/
│   └── Runner/
│       └── Assets.xcassets/
│           └── AppIcon.appiconset/
├── lib/
├── pubspec.yaml
└── [Other files]
```

### pubspec.yaml

```yaml
name: my_app
description: A Flutter application

dependencies:
  flutter:
    sdk: flutter

flutter:
  uses-material-design: true
```

### Flutter Launcher Icons Package

When using `flutter_launcher_icons`:

```yaml
dev_dependencies:
  flutter_launcher_icons: "^0.13.0"

flutter_launcher_icons:
  android: true
  ios: true
  image_path: "assets/icon/icon.png"
```

### Detection Patterns

- Look for `pubspec.yaml`
- Check for both `android/` and `ios/` directories
- Find `lib/` directory with Dart files

## Cordova/Ionic

### Cordova Project Structure

```
MyApp/
├── www/
│   └── [Web assets]
├── platforms/
│   ├── android/
│   │   └── app/
│   │       └── src/
│   │           └── main/
│   │               └── res/
│   └── ios/
│       └── MyApp/
│           └── Images.xcassets/
├── config.xml
└── package.json
```

### config.xml Icon Configuration

```xml
<icon src="res/icon.png" />
<platform name="android">
    <icon src="res/android/icon-ldpi.png" density="ldpi" />
    <icon src="res/android/icon-mdpi.png" density="mdpi" />
    <icon src="res/android/icon-hdpi.png" density="hdpi" />
    <icon src="res/android/icon-xhdpi.png" density="xhdpi" />
</platform>
<platform name="ios">
    <icon src="res/ios/icon.png" width="57" height="57" />
    <icon src="res/ios/icon@2x.png" width="114" height="114" />
</platform>
```

### Detection Patterns

- Look for `config.xml`
- Check for `platforms/` directory
- Find `www/` directory

## Progressive Web App (PWA)

### PWA Project Structure

```
my-pwa/
├── public/
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── manifest.json
│   └── index.html
├── src/
│   └── [Source files]
└── package.json
```

### manifest.json

```json
{
  "name": "My PWA",
  "short_name": "PWA",
  "icons": [
    {
      "src": "favicon-16x16.png",
      "sizes": "16x16",
      "type": "image/png"
    },
    {
      "src": "android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "theme_color": "#000000",
  "background_color": "#ffffff",
  "display": "standalone"
}
```

### Detection Patterns

- Look for `manifest.json` or `site.webmanifest`
- Check for `public/`, `static/`, or `www/` directories
- Find PWA-related meta tags in HTML

## Electron

### Electron Project Structure

```
my-electron-app/
├── build/
│   ├── icon.icns (macOS)
│   ├── icon.ico (Windows)
│   └── icons/
│       ├── 16x16.png
│       ├── 32x32.png
│       ├── 128x128.png
│       ├── 256x256.png
│       └── 512x512.png
├── src/
├── package.json
└── electron-builder.yml
```

### electron-builder.yml

```yaml
appId: com.myapp.id
productName: My App

mac:
  icon: build/icon.icns
  category: public.app-category.productivity

win:
  icon: build/icon.ico

linux:
  icon: build/icons/
```

### Detection Patterns

- Look for `electron` in `package.json` dependencies
- Check for `electron-builder.yml` or `electron-builder.json`
- Find `build/` or `resources/` directory with icons

## Xamarin

### Xamarin.Forms Project Structure

```
MyApp/
├── MyApp.Android/
│   └── Resources/
│       ├── mipmap-mdpi/
│       ├── mipmap-hdpi/
│       ├── mipmap-xhdpi/
│       ├── mipmap-xxhdpi/
│       └── mipmap-xxxhdpi/
├── MyApp.iOS/
│   └── Assets.xcassets/
│       └── AppIcon.appiconset/
└── MyApp/
    └── [Shared code]
```

### Detection Patterns

- Look for `.csproj` files
- Check for `Resources/` (Android) and `Assets.xcassets/` (iOS)
- Find Xamarin-specific namespaces in source files

## Unity

### Unity Mobile Project

```
MyUnityApp/
├── Assets/
│   └── [Game assets]
├── ProjectSettings/
└── Builds/
    ├── Android/
    │   └── [Build output]
    └── iOS/
        └── [Build output]
```

Unity handles icons through:
- **Android**: Player Settings → Android → Icon
- **iOS**: Player Settings → iOS → Icon

### Detection Patterns

- Look for `Assets/` and `ProjectSettings/` directories
- Check for `*.unity` scene files
- Find `manifest.json` in `Packages/`

## Key Takeaways

### Universal Detection Strategy

1. **Check for framework-specific files**:
   - iOS: `*.xcodeproj`, `*.xcworkspace`
   - Android: `build.gradle`, `settings.gradle`
   - React Native: `package.json` with `react-native`
   - Flutter: `pubspec.yaml`
   - PWA: `manifest.json`

2. **Locate icon directories**:
   - iOS: `Assets.xcassets/AppIcon.appiconset/`
   - Android: `res/mipmap-*/`
   - Web: `public/`, `static/`, or `www/`

3. **Identify existing icons**:
   - Search for `ic_launcher*.png` (Android)
   - Search for `Icon-*.png` (iOS)
   - Search for `favicon*.png` (Web)

### Best Practices

- Always backup existing icons before replacement
- Maintain directory structure
- Update configuration files (Contents.json, manifest.json)
- Test on target platforms after icon changes
- Keep source files (1024x1024 or larger) for future updates
