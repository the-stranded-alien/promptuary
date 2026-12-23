import AppKit
import OSLog
import SwiftUI
import WidgetKit

/// The app that carries the widget. A click on a widget icon starts it with a link: it opens the
/// website and quits, without a window or a Dock icon. Opened by hand, it shows the same icons.
final class AppDelegate: NSObject, NSApplicationDelegate {
    private let log = Logger(subsystem: "in.promptuary.widget", category: "links")
    private var window: NSWindow?
    private var openedLink = false

    func application(_ application: NSApplication, open urls: [URL]) {
        openedLink = true
        let sites = urls.compactMap { PromptuaryApp.matching($0)?.site }
        for site in sites {
            // Public, or newer macOS versions may record the address as "<private>".
            log.notice("Opening \(site.absoluteString, privacy: .public)")
            NSWorkspace.shared.open(site)
        }
        if window == nil {
            DispatchQueue.main.asyncAfter(deadline: .now() + 1) {
                if self.window == nil { NSApp.terminate(nil) }
            }
        }
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        // A link that started the app can arrive just after launch.
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) {
            guard !self.openedLink else { return }
            // Redraws widgets already on the desktop after an update.
            WidgetCenter.shared.reloadAllTimelines()
            self.showWindow()
        }
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows: Bool) -> Bool {
        showWindow()
        return false
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

    private func showWindow() {
        if window == nil {
            let new = NSWindow(contentViewController: NSHostingController(rootView: WelcomeView()))
            new.title = "Promptuary"
            new.styleMask = [.titled, .closable, .miniaturizable]
            new.isReleasedWhenClosed = false
            new.center()
            window = new
        }
        NSApp.setActivationPolicy(.regular)
        window?.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }
}

struct WelcomeView: View {
    var body: some View {
        VStack(spacing: 16) {
            LauncherBoard(layout: .extraLarge)
                .frame(width: 690, height: 318)
                .background(BoardBackground())
                .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
            Text("To add the widget, right-click the desktop, choose Edit Widgets and search for Promptuary.")
                .font(.callout)
                .foregroundStyle(.secondary)
        }
        .padding(24)
    }
}

let delegate = AppDelegate()
NSApplication.shared.delegate = delegate
NSApplication.shared.run()
