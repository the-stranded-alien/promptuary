import ImageIO
import SwiftUI
import WidgetKit

/// Every app as an icon with its name, linking to its website, grouped into named sections.
struct AppGrid: View {
    /// How many sections share a row.
    let sectionsPerRow: Int
    let iconSize: CGFloat
    var nameSize: CGFloat = 11
    var nameLines = 1
    var headerSize: CGFloat = 11
    var rowSpacing: CGFloat = 8

    private let sectionGap: CGFloat = 14

    private var rows: [[AppSection]] {
        let all = AppSection.all
        return stride(from: 0, to: all.count, by: sectionsPerRow).map {
            Array(all[$0..<min($0 + sectionsPerRow, all.count)])
        }
    }

    var body: some View {
        VStack(spacing: rowSpacing) {
            ForEach(rows.indices, id: \.self) { index in
                GeometryReader { area in
                    HStack(spacing: sectionGap) {
                        ForEach(rows[index]) { section in
                            block(section)
                                .frame(width: width(of: section, in: rows[index], total: area.size.width))
                        }
                    }
                }
            }
        }
    }

    /// Sections in a row share its width by how many apps they hold, so icons are evenly spaced.
    private func width(of section: AppSection, in row: [AppSection], total: CGFloat) -> CGFloat {
        let apps = row.reduce(0) { $0 + $1.apps.count }
        let free = total - sectionGap * CGFloat(row.count - 1)
        return max(0, free * CGFloat(section.apps.count) / CGFloat(apps))
    }

    private func block(_ section: AppSection) -> some View {
        VStack(spacing: 2) {
            HStack(spacing: 6) {
                Text(section.name)
                    .font(.system(size: headerSize, weight: .semibold))
                    .foregroundStyle(.secondary)
                    .fixedSize()
                    .accessibilityAddTraits(.isHeader)
                Rectangle()
                    .fill(.primary.opacity(0.2))
                    .frame(height: 1)
            }
            HStack(spacing: 0) {
                ForEach(section.apps) { tile($0) }
            }
        }
    }

    private func lines(of name: String) -> [String] {
        nameLines > 1 && name.count > 10 ? name.split(separator: " ").map(String.init) : [name]
    }

    private func tile(_ app: PromptuaryApp) -> some View {
        Link(destination: app.link) {
            VStack(spacing: nameLines > 1 ? 2 : 4) {
                AppIcon(id: app.id, size: iconSize)
                    .frame(width: iconSize, height: iconSize)
                VStack(spacing: 0) {
                    // Each line shrinks on its own: one wrapped text is cut short instead.
                    ForEach(lines(of: app.name), id: \.self) { line in
                        Text(line)
                            .font(.system(size: nameSize, weight: .medium))
                            .foregroundStyle(.primary)
                            .lineLimit(1)
                            .minimumScaleFactor(0.75)
                    }
                }
                .frame(height: nameSize * 1.3 * CGFloat(nameLines), alignment: .top)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Open \(app.name)")
    }
}

extension AppGrid {
    /// Medium is short on space, so names are smaller and "AI Frameworks" takes two lines.
    static let medium = AppGrid(sectionsPerRow: 2, iconSize: 30, nameSize: 8.5, nameLines: 2, headerSize: 9, rowSpacing: 2)
    static let large = AppGrid(sectionsPerRow: 1, iconSize: 42)
    static let extraLarge = AppGrid(sectionsPerRow: 2, iconSize: 72, headerSize: 13, rowSpacing: 12)
}

private struct AppIcon: View {
    let id: String
    let size: CGFloat

    var body: some View {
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
