import SwiftUI
import WebKit
import UIKit

@main
struct DeviceAtlasApp: App {
    var body: some Scene {
        WindowGroup { AtlasView().background(Color(red: 0.067, green: 0.098, blue: 0.102)) }
    }
}

struct AtlasView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let controller = WKUserContentController()
        controller.add(context.coordinator, name: "atlas")
        let configuration = WKWebViewConfiguration()
        configuration.userContentController = controller
        configuration.websiteDataStore = .nonPersistent()
        let view = WKWebView(frame: .zero, configuration: configuration)
        view.isOpaque = false
        view.backgroundColor = UIColor(red: 0.067, green: 0.098, blue: 0.102, alpha: 1)
        view.scrollView.backgroundColor = view.backgroundColor
        view.navigationDelegate = context.coordinator
        context.coordinator.webView = view
        if let index = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "shared") {
            context.coordinator.indexURL = index.standardizedFileURL
            view.loadFileURL(index, allowingReadAccessTo: index.deletingLastPathComponent())
        } else {
            view.loadHTMLString("<p>Le répertoire local est introuvable dans l'application.</p>", baseURL: nil)
        }
        return view
    }
    func updateUIView(_ view: WKWebView, context: Context) {}
    static func dismantleUIView(_ view: WKWebView, coordinator: Coordinator) {
        view.stopLoading()
        view.configuration.userContentController.removeScriptMessageHandler(forName: "atlas")
        view.navigationDelegate = nil
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        weak var webView: WKWebView?
        var indexURL: URL?
        let trustedSources = Set(["support.apple.com", "support.google.com", "support.microsoft.com", "learn.microsoft.com"])

        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = action.request.url else { decisionHandler(.cancel); return }
            if url.isFileURL && url.standardizedFileURL == indexURL {
                decisionHandler(.allow)
                return
            }
            if action.navigationType == .linkActivated, url.scheme == "https", let host = url.host, trustedSources.contains(host) {
                UIApplication.shared.open(url)
            }
            decisionHandler(.cancel)
        }

        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.name == "atlas", message.frameInfo.isMainFrame, message.webView === webView,
                  let body = message.body as? [String: Any], let action = body["action"] as? String else { return }
            if action == "language_get" {
                let value = UserDefaults.standard.string(forKey: "deviceatlas.language") == "en" ? "en" : "fr"
                webView?.evaluateJavaScript("window.AtlasI18n.setLanguage('\(value)', false);", completionHandler: nil)
            } else if action == "language_set", let language = body["language"] as? String, ["fr", "en"].contains(language) {
                UserDefaults.standard.set(language, forKey: "deviceatlas.language")
            } else if action == "snapshot" {
                let report = makeSnapshot()
                saveSnapshotIfEnabled(report)
                guard let data = try? JSONSerialization.data(withJSONObject: report), let json = String(data: data, encoding: .utf8) else { return }
                webView?.evaluateJavaScript("window.deviceAtlasReceive(\(json));", completionHandler: nil)
            } else if action == "history_state" {
                sendHistory()
            } else if action == "history_enable", let enabled = body["enabled"] as? Bool {
                UserDefaults.standard.set(enabled, forKey: "deviceatlas.history.enabled")
                sendHistory()
            } else if action == "history_clear" {
                UserDefaults.standard.removeObject(forKey: "deviceatlas.history.reports")
                sendHistory()
            } else if action == "share", let report = body["report"] as? String, report.utf8.count <= 50000,
                      let data = report.data(using: .utf8), (try? JSONSerialization.jsonObject(with: data)) != nil {
                share(report)
            }
        }

        private func saveSnapshotIfEnabled(_ report: [String: Any]) {
            let defaults = UserDefaults.standard
            guard defaults.bool(forKey: "deviceatlas.history.enabled"),
                  let data = try? JSONSerialization.data(withJSONObject: report),
                  let text = String(data: data, encoding: .utf8) else { return }
            var reports = defaults.stringArray(forKey: "deviceatlas.history.reports") ?? []
            reports.append(text)
            defaults.set(reports, forKey: "deviceatlas.history.reports")
        }

        private func sendHistory() {
            let defaults = UserDefaults.standard
            let reports = defaults.stringArray(forKey: "deviceatlas.history.reports") ?? []
            let visible: [[String: Any]] = reports.suffix(50).compactMap { text in
                guard let data = text.data(using: .utf8), let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return nil }
                return object
            }
            let response: [String: Any] = ["enabled": defaults.bool(forKey: "deviceatlas.history.enabled"), "count": reports.count, "reports": visible]
            guard let data = try? JSONSerialization.data(withJSONObject: response), let json = String(data: data, encoding: .utf8) else { return }
            webView?.evaluateJavaScript("window.deviceAtlasHistoryReceive(\(json));", completionHandler: nil)
        }

        private func share(_ report: String) {
            guard let scene = UIApplication.shared.connectedScenes.compactMap({ $0 as? UIWindowScene }).first(where: { $0.activationState == .foregroundActive }),
                  var presenter = scene.windows.first(where: { $0.isKeyWindow })?.rootViewController else { return }
            while let current = presenter.presentedViewController { presenter = current }
            let sheet = UIActivityViewController(activityItems: [report], applicationActivities: nil)
            if let popover = sheet.popoverPresentationController {
                popover.sourceView = presenter.view
                popover.sourceRect = CGRect(x: presenter.view.bounds.midX, y: presenter.view.bounds.midY, width: 1, height: 1)
            }
            presenter.present(sheet, animated: true)
        }

        private func metric(_ label: String, _ value: Any?, _ unit: String, _ source: String, _ note: String = "") -> [String: Any] {
            ["label": label, "value": value ?? NSNull(), "unit": unit, "source": source, "note": note]
        }
        private func gib(_ bytes: UInt64?) -> Double? {
            guard let bytes = bytes, bytes > 0 else { return nil }
            return (Double(bytes) / 1_073_741_824 * 100).rounded() / 100
        }
        private func makeSnapshot() -> [String: Any] {
            let device = UIDevice.current
            device.isBatteryMonitoringEnabled = true
            let level = device.batteryLevel
            let charge: Int? = level >= 0 && level <= 1 ? Int((level * 100).rounded()) : nil
            let state: String?
            switch device.batteryState {
            case .charging: state = "En charge"
            case .unplugged: state = "Sur batterie"
            case .full: state = "Chargée"
            default: state = nil
            }
            let isPad = device.userInterfaceIdiom == .pad
            let filesystem = try? FileManager.default.attributesOfFileSystem(forPath: NSHomeDirectory())
            let volumeSize = (filesystem?[.systemSize] as? NSNumber)?.uint64Value
            let available = (filesystem?[.systemFreeSize] as? NSNumber)?.uint64Value
            let metrics: [[String: Any]] = [
                metric("Famille de l'appareil", device.model, "", "Apple UIDevice", "Le nom exact du modèle n'est pas fourni par cette lecture."),
                metric("Système", "\(device.systemName) \(device.systemVersion)", "", "Apple UIDevice"),
                metric("Type d'appareil", isPad ? "iPad" : "iPhone", "", "Apple UIDevice"),
                metric("Charge actuelle de la batterie", charge, "%", "Apple UIDevice", "Ce pourcentage est le niveau de charge, pas la capacité maximale ni l'usure."),
                metric("État de charge", state, "", "Apple UIDevice"),
                metric("Mémoire physique visible", gib(ProcessInfo.processInfo.physicalMemory), "Gio", "Apple ProcessInfo", "La lecture ne teste pas les cellules de mémoire."),
                metric("Volume contenant l'application", gib(volumeSize), "Gio", "Apple FileManager", "Volume associé à l'application; ce n'est pas nécessairement la capacité commerciale annoncée."),
                metric("Espace libre du volume", gib(available), "Gio", "Apple FileManager", "La valeur peut changer avec le temps et différer de l'espace affiché dans Réglages."),
                metric("Capacité maximale de batterie et cycles", nil, "", "Non fournis par les API utilisées", "La charge actuelle ne permet pas de calculer l'état de santé ou les cycles. Sur certains appareils, consultez Réglages > Batterie > État de la batterie."),
                metric("Température batterie et processeur", nil, "", "Non fournies par les API utilisées", "Aucune mesure de température n'est inventée."),
                metric("Date de fabrication de l'appareil ou batterie", nil, "", "Non communiquée", "La version d'iOS ne prouve pas la date de fabrication."),
                metric("Virus et durée de vie", nil, "", "Non analysés", "Cette lecture ne vérifie pas les fichiers personnels et ne prédit pas la date de panne.")
            ]
            return ["schema_version": 1, "platform": isPad ? "iPadOS" : "iOS", "device_type": isPad ? "ipad" : "iphone",
                    "captured_at_utc": ISO8601DateFormatter().string(from: Date()), "metrics": metrics]
        }
    }
}
