import SwiftUI
import WidgetKit

struct LauncherEntry: TimelineEntry {
    let date: Date
}

/// The icons never change, so there is one entry and no refresh.
struct LauncherProvider: TimelineProvider {
    func placeholder(in context: Context) -> LauncherEntry { LauncherEntry(date: .now) }

    func getSnapshot(in context: Context, completion: @escaping (LauncherEntry) -> Void) {
        completion(LauncherEntry(date: .now))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<LauncherEntry>) -> Void) {
        completion(Timeline(entries: [LauncherEntry(date: .now)], policy: .never))
    }
}

extension View {
    fileprivate func board() -> some View {
        // The icons never change, so show them while macOS loads the widget, not grey boxes.
        unredacted()
            .widgetURL(PromptuaryApp.hub.link)
            .containerBackground(for: .widget) { BoardBackground() }
    }
}

struct LauncherView: View {
    @Environment(\.widgetFamily) private var family

    var body: some View {
        switch family {
        case .systemMedium: LauncherBoard(layout: .medium).board()
        case .systemExtraLarge: LauncherBoard(layout: .extraLarge).board()
        default: LauncherBoard(layout: .large).board()
        }
    }
}

// No widget has a small size: macOS gives a small widget a single link, not one per icon.

struct AllAppsWidget: Widget {
    var body: some WidgetConfiguration {
        // Changing a kind removes that widget from people's desktops.
        StaticConfiguration(kind: "PromptuaryLauncher", provider: LauncherProvider()) { _ in
            LauncherView()
        }
        .configurationDisplayName("Promptuary")
        .description("Every Promptuary app, by category.")
        .contentMarginsDisabled()
        .supportedFamilies([.systemMedium, .systemLarge, .systemExtraLarge])
    }
}

private func category(_ section: AppSection, _ description: LocalizedStringKey) -> some WidgetConfiguration {
    StaticConfiguration(kind: "Promptuary\(section.name)", provider: LauncherProvider()) { _ in
        CategoryBoard(section: section).board()
    }
    .configurationDisplayName(section.name)
    .description(description)
    .contentMarginsDisabled()
    .supportedFamilies([.systemMedium])
}

struct AppsWidget: Widget {
    var body: some WidgetConfiguration { category(.apps, "Write, draw, take notes and plan.") }
}

struct ToolsWidget: Widget {
    var body: some WidgetConfiguration { category(.tools, "PDF, developer tools and saved prompts.") }
}

struct WebsitesWidget: Widget {
    var body: some WidgetConfiguration { category(.websites, "Promptuary, the blog, research and the newsletter.") }
}

struct LearnWidget: Widget {
    var body: some WidgetConfiguration { category(.learn, "Free courses on AI and software engineering.") }
}

@main
struct PromptuaryWidgets: WidgetBundle {
    var body: some Widget {
        AllAppsWidget()
        AppsWidget()
        ToolsWidget()
        WebsitesWidget()
        LearnWidget()
    }
}
