# Promptuary widget for macOS

A desktop and Notification Center widget with a named icon for each Promptuary app. A click opens that website in the default browser. macOS 14 or later, Mac only.

## Install

Needs Apple's Command Line Tools (`xcode-select --install`), not Xcode.

```bash
./build.sh --install
```

Then right-click the desktop, choose **Edit Widgets**, search for **Promptuary** and drag a size out:

- **Promptuary** (Medium, Large, Extra Large): every app, in a card for each category.
- **Apps**, **Tools**, **Websites**, **Learn** (Medium): one category each, with bigger icons.

Keep Promptuary.app in Applications: the widget lives inside it. To uninstall, delete the app.

## Add or change an app

1. Edit the categories in `Sources/Shared/Apps.swift`.
2. Put its icon at `Resources/icons/<id>.png` (256 × 256, transparent).
3. Run `./build.sh --install` again.

The layouts are at the end of `LauncherBoard` in `Sources/Shared/Launcher.swift`: a list of cards per row and how wide each one is. A category with more than five apps needs a wider card there. Put a short name between two long ones, so that names don't touch.

## How a click works

macOS sends a widget's links to the app that owns it. The icons use `promptuary-widget://open/<id>`; the app looks the id up in its list, opens the website and quits. It is signed for the Mac that built it, so giving it to other people needs an Apple Developer ID signature and notarization.
