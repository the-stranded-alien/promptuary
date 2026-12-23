import Foundation

/// One Promptuary website. `id` is also the file name of its icon in Resources/icons.
struct PromptuaryApp: Identifiable {
    let id: String
    let name: String
    /// For places too narrow for the full name.
    let shortName: String
    let site: URL

    init(_ id: String, _ name: String, _ host: String, short: String? = nil) {
        self.id = id
        self.name = name
        shortName = short ?? name
        site = URL(string: "https://\(host)/")!
    }

    /// The link a widget icon carries. macOS hands a widget's links to the app that owns the
    /// widget, so the app has its own scheme and opens `site` in the default browser.
    var link: URL { URL(string: "\(Self.scheme)://open/\(id)")! }

    static let scheme = "promptuary-widget"

    /// Only ids from the list below resolve, so no other page can be opened through the scheme.
    static func matching(_ url: URL) -> PromptuaryApp? {
        guard url.scheme == scheme, url.host() == "open" else { return nil }
        return all.first { $0.id == url.lastPathComponent }
    }

    static let hub = PromptuaryApp("hub", "Promptuary", "promptuary.in")

    static let all = AppSection.all.flatMap(\.apps)
}

/// A named group of apps, shown in its own card and available as its own widget.
struct AppSection: Identifiable {
    let name: String
    let apps: [PromptuaryApp]
    var id: String { name }

    static let all = [apps, tools, websites, learn]

    static let apps = AppSection(name: "Apps", apps: [
        .init("markdown", "Markdown", "markdown.promptuary.in"),
        .init("draw", "Draw", "draw.promptuary.in"),
        .init("notes", "Notes", "notes.promptuary.in"),
        .init("todos", "Todos", "todos.promptuary.in"),
        .init("tasks", "Tasks", "tasks.promptuary.in"),
    ])

    static let tools = AppSection(name: "Tools", apps: [
        .init("pdf", "PDF", "pdf.promptuary.in"),
        .init("dev", "Dev", "dev.promptuary.in"),
        .init("vault", "AI Vault", "vault.promptuary.in"),
    ])

    static let websites = AppSection(name: "Websites", apps: [
        .hub,
        .init("research", "Research", "research.promptuary.in"),
        .init("blogs", "Blog", "blogs.promptuary.in"),
        .init("news", "Newsletter", "news.promptuary.in"),
    ])

    static let learn = AppSection(name: "Learn", apps: [
        .init("ai", "AI", "ai.promptuary.in"),
        .init("learn", "Learn", "learn.promptuary.in"),
        .init("ai-frameworks", "AI Frameworks", "ai-frameworks.promptuary.in", short: "Frameworks"),
    ])
}
