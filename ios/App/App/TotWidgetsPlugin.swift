import Capacitor
import Foundation
import WidgetKit

/// Cầu nối giữa app web và widget: app gửi dữ liệu sang, và lấy về câu trả lời đã bấm trên widget.
@objc(TotWidgetsPlugin)
public class TotWidgetsPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "TotWidgetsPlugin"
    public let jsName = "TotWidgets"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "sync", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pull", returnType: CAPPluginReturnPromise)
    ]

    @objc func sync(_ call: CAPPluginCall) {
        guard let data = call.getString("data") else {
            call.reject("Thiếu data")
            return
        }
        let defaults = TotStore.defaults
        defaults.set(data, forKey: TotStore.keyData)
        let todayKey = TotStore.answerPrefix + TotStore.dayKey(Date())
        for key in defaults.dictionaryRepresentation().keys
        where key.hasPrefix(TotStore.answerPrefix) && key != todayKey {
            defaults.removeObject(forKey: key)
        }
        if #available(iOS 14.0, *) {
            WidgetCenter.shared.reloadAllTimelines()
        }
        call.resolve()
    }

    @objc func pull(_ call: CAPPluginCall) {
        var answers: [String: String] = [:]
        for (key, value) in TotStore.defaults.dictionaryRepresentation() {
            if key.hasPrefix(TotStore.answerPrefix), let move = value as? String {
                answers[String(key.dropFirst(TotStore.answerPrefix.count))] = move
            }
        }
        call.resolve(["answers": answers])
    }
}
