import ImageIO
import SwiftUI
import WidgetKit

/// Every app in one widget: a card per category, on a grid of equal units so card edges line up.
struct LauncherBoard: View {
    struct Layout {
        var padding: CGFloat
        var gap: CGFloat
        var radius: CGFloat
        var inset: CGFloat
        var icon: CGFloat
        var name: CGFloat
        var header: CGFloat
        /// Each row's cards and how many grid units each one spans. Rows add up to the same total.
        var rows: [[(card: Card, units: Int)]]
        /// The Promptuary card has its name beside the icon, not under it.
        var wideHub = false
    }

    enum Card { case apps, tools, websites, learn, hub }

    let layout: Layout

    var body: some View {
        GeometryReader { area in
            let units = CGFloat(layout.rows[0].reduce(0) { $0 + $1.units })
            let unit = (area.size.width - layout.gap * (units - 1)) / units
            VStack(spacing: layout.gap) {
                ForEach(layout.rows.indices, id: \.self) { row in
                    HStack(spacing: layout.gap) {
                        ForEach(layout.rows[row].indices, id: \.self) { column in
                            let item = layout.rows[row][column]
                            let span = CGFloat(item.units)
                            card(item.card)
                                .frame(width: max(0, unit * span + layout.gap * (span - 1)))
                        }
                    }
                }
            }
        }
        .padding(layout.padding)
    }

    @ViewBuilder private func card(_ card: Card) -> some View {
        switch card {
        case .apps: group(.apps)
        case .tools: group(.tools)
        case .websites: group(.websites)
        case .learn: group(.learn)
        case .hub: hub
        }
    }

    private func group(_ section: AppSection) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(section.name)
                .font(.system(size: layout.header, weight: .semibold))
                .modifier(Tone(.secondary))
                .padding(.leading, layout.inset * 0.75)
                .accessibilityAddTraits(.isHeader)
            HStack(spacing: 0) {
                // Promptuary itself has its own card.
                ForEach(section.apps.filter { $0.id != PromptuaryApp.hub.id }) { app in
                    AppTile(app: app, name: app.shortName, icon: layout.icon, size: layout.name)
                }
            }
        }
        .padding(layout.inset)
        .modifier(CardSurface(radius: layout.radius))
    }

    private var hub: some View {
        Link(destination: PromptuaryApp.hub.link) {
            Group {
                if layout.wideHub {
                    HStack(spacing: 14) {
                        AppIcon(id: "hub", size: layout.icon + 6)
                        VStack(alignment: .leading, spacing: 1) {
                            Text("Promptuary").font(.system(size: 19, weight: .bold)).modifier(Tone(.primary))
                            Text("All apps").font(.system(size: 13)).modifier(Tone(.secondary))
                        }
                    }
                } else {
                    VStack(spacing: layout.icon * 0.1) {
                        AppIcon(id: "hub", size: layout.icon + 4)
                        Text("Promptuary")
                            .font(.system(size: layout.name + 1, weight: .bold))
                            .modifier(Tone(.primary))
                            .lineLimit(1)
                            .minimumScaleFactor(0.75)
                    }
                }
            }
            .padding(.horizontal, layout.inset)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .modifier(CardSurface(radius: layout.radius, highlighted: true))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Open Promptuary")
    }
}

extension LauncherBoard.Layout {
    static let medium = Self(
        padding: 8, gap: 6, radius: 14, inset: 5, icon: 29, name: 8, header: 8,
        // Half units, so "Frameworks" and "Newsletter" both get about 41 points.
        rows: [[(.apps, 10), (.tools, 6)], [(.learn, 7), (.websites, 5), (.hub, 4)]])
    static let large = Self(
        padding: 11, gap: 8, radius: 16, inset: 8, icon: 44, name: 10.5, header: 10,
        rows: [[(.apps, 5)], [(.learn, 3), (.websites, 2)], [(.tools, 3), (.hub, 2)]])
    static let extraLarge = Self(
        padding: 14, gap: 10, radius: 18, inset: 10, icon: 66, name: 12, header: 11,
        rows: [[(.apps, 5), (.tools, 3)], [(.learn, 3), (.websites, 2), (.hub, 3)]], wideHub: true)
}

/// One category in a widget of its own, with a card per app.
struct CategoryBoard: View {
    let section: AppSection

    var body: some View {
        let few = section.apps.count <= 3
        VStack(alignment: .leading, spacing: 8) {
            Text(section.name)
                .font(.system(size: 13, weight: .semibold))
                .modifier(Tone(.primary))
                .padding(.leading, 4)
                .accessibilityAddTraits(.isHeader)
            HStack(spacing: 7) {
                ForEach(section.apps) { app in
                    AppTile(app: app, name: few ? app.name : app.shortName, icon: few ? 52 : 42, size: few ? 12 : 10)
                        .padding(.horizontal, 3)
                        .modifier(CardSurface(radius: 14))
                }
            }
        }
        .padding(12)
    }
}

/// The slightly violet surface behind every widget.
struct BoardBackground: View {
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        LinearGradient(
            colors: scheme == .dark ? [Brand.surface3Dark, Brand.appDark] : [.white, Brand.surface3Light],
            startPoint: .topLeading, endPoint: .bottomTrailing)
    }
}

private struct AppTile: View {
    let app: PromptuaryApp
    let name: String
    let icon: CGFloat
    let size: CGFloat

    var body: some View {
        Link(destination: app.link) {
            VStack(spacing: icon * 0.1) {
                AppIcon(id: app.id, size: icon)
                Text(name)
                    .font(.system(size: size, weight: .medium))
                    .modifier(Tone(.primary))
                    .lineLimit(1)
                    .minimumScaleFactor(0.75)
                    // The same height for names that shrink, so icons in a row stay level.
                    .frame(height: size * 1.25)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Open \(app.name)")
    }
}

private struct CardSurface: ViewModifier {
    let radius: CGFloat
    var highlighted = false
    @Environment(\.colorScheme) private var scheme
    @Environment(\.colorSchemeContrast) private var contrast

    func body(content: Content) -> some View {
        let shape = RoundedRectangle(cornerRadius: radius, style: .continuous)
        let dark = scheme == .dark
        let line = contrast == .increased ? 0.5 : (dark ? 0.1 : 0.12)
        content
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background {
                if highlighted {
                    shape.fill(LinearGradient(
                        colors: [Brand.violet.opacity(dark ? 0.45 : 0.2), Brand.magenta.opacity(dark ? 0.35 : 0.16),
                                 Brand.coral.opacity(dark ? 0.28 : 0.12)],
                        startPoint: .topLeading, endPoint: .bottomTrailing))
                } else {
                    shape.fill(.white.opacity(dark ? 0.06 : 0.85))
                }
            }
            .overlay(shape.strokeBorder(dark ? .white.opacity(line) : Brand.text3Light.opacity(line), lineWidth: 0.75))
    }
}

/// Text in the brand's violet-tinted neutrals.
private struct Tone: ViewModifier {
    enum Level { case primary, secondary }
    let level: Level
    @Environment(\.colorScheme) private var scheme

    init(_ level: Level) { self.level = level }

    func body(content: Content) -> some View {
        let dark = scheme == .dark
        content.foregroundStyle(
            level == .primary ? (dark ? Brand.text1Dark : Brand.text1Light) : (dark ? Brand.text2Dark : Brand.text3Light))
    }
}

/// Values from brand/tokens/promptuary.css, by the same names.
private enum Brand {
    static let violet = hex(0x581CF9)
    static let magenta = hex(0xEB2C87)
    static let coral = hex(0xF75153)
    static let surface3Light = hex(0xEFEDF8)
    static let surface3Dark = hex(0x262243)
    static let appDark = hex(0x0E0C1A)
    static let text1Light = hex(0x13111F)
    static let text1Dark = hex(0xF3F1FF)
    static let text2Dark = hex(0xCAC6E6)
    static let text3Light = hex(0x57537A)

    private static func hex(_ value: UInt32) -> Color {
        Color(.sRGB, red: Double(value >> 16 & 255) / 255, green: Double(value >> 8 & 255) / 255, blue: Double(value & 255) / 255)
    }
}

private struct AppIcon: View {
    let id: String
    let size: CGFloat

    var body: some View {
        picture.frame(width: size, height: size)
    }

    @ViewBuilder private var picture: some View {
        if let picture = Self.load(id, pixels: Int(size * 2)) {
            let icon = Image(decorative: picture, scale: 2).resizable()
            if #available(macOS 15.0, *) {
                // Without this, a tinted or clear desktop flattens each icon to a plain hexagon.
                icon.widgetAccentedRenderingMode(.fullColor).scaledToFit()
            } else {
                icon.scaledToFit()
            }
        }
    }

    /// Decodes the icon at the size it is drawn. macOS gives a widget little memory, and
    /// a widget that goes over it stays blank.
    private static func load(_ id: String, pixels: Int) -> CGImage? {
        guard let url = Bundle.main.url(forResource: id, withExtension: "png", subdirectory: "icons"),
              let source = CGImageSourceCreateWithURL(url as CFURL, nil) else { return nil }
        return CGImageSourceCreateThumbnailAtIndex(source, 0, [
            kCGImageSourceCreateThumbnailFromImageAlways: true,
            kCGImageSourceThumbnailMaxPixelSize: pixels,
        ] as CFDictionary)
    }
}
