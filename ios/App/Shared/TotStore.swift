import Foundation

/// Dữ liệu dùng chung giữa app và widget, lưu trong App Group.
enum TotStore {
    static let group = "group.com.totchess.app"
    static let keyData = "data"
    static let answerPrefix = "ans_"

    static var defaults: UserDefaults {
        UserDefaults(suiteName: group) ?? .standard
    }

    static var calendar: Calendar {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = .current
        return cal
    }

    static func dayKey(_ date: Date, offset: Int = 0) -> String {
        let cal = calendar
        let day = cal.date(byAdding: .day, value: offset, to: date) ?? date
        let c = cal.dateComponents([.year, .month, .day], from: day)
        return String(format: "%04d-%02d-%02d", c.year ?? 0, c.month ?? 0, c.day ?? 0)
    }
}

struct TotPuzzle {
    struct Option {
        let label: String
        let move: String
    }

    let goal: String
    let fen: String
    let correct: String
    let options: [Option]
}

/// Trạng thái hiển thị của widget, tính từ dữ liệu app gửi sang lần gần nhất.
/// App có thể không mở trong nhiều ngày, nên mọi thứ phụ thuộc "hôm nay"
/// (nhiệm vụ, chuỗi, câu đố) được tính lại ở đây theo thời điểm truyền vào.
struct TotState {
    enum Remind { case wait, urgent, done }
    enum Dot { case off, on, now, future }

    static let maxCount = [1, 3, 1]

    var today = ""
    var streak = 0
    var activeToday = false
    var cur = [0, 0, 0]
    var week = [Dot](repeating: .off, count: 7)
    var remindOn = true
    var remindTime = "20:00"
    var remind = Remind.wait
    var hoursLeft = 0
    /// Câu đố của hôm nay, nil nếu app chưa gửi dữ liệu cho ngày này.
    var puzzle: TotPuzzle?
    /// Nước đã chọn (dạng e2e4), nil nếu chưa trả lời.
    var answer: String?
    var solved = false

    var doneCount: Int {
        (0..<3).filter { cur[$0] >= TotState.maxCount[$0] }.count
    }

    /// Phút trong ngày của giờ nhắc.
    var remindMinutes: Int {
        let p = remindTime.split(separator: ":").compactMap { Int($0) }
        return p.count == 2 ? p[0] * 60 + p[1] : 20 * 60
    }

    private static func int(_ value: Any?) -> Int {
        (value as? NSNumber)?.intValue ?? 0
    }

    private static func bool(_ value: Any?) -> Bool {
        (value as? NSNumber)?.boolValue ?? false
    }

    static func load(at now: Date = Date(), defaults: UserDefaults = TotStore.defaults) -> TotState {
        var d: [String: Any] = [:]
        if let raw = defaults.string(forKey: TotStore.keyData),
           let bytes = raw.data(using: .utf8),
           let json = try? JSONSerialization.jsonObject(with: bytes) as? [String: Any] {
            d = json
        }

        var s = TotState()
        s.today = TotStore.dayKey(now)
        let yesterday = TotStore.dayKey(now, offset: -1)
        let sameDay = (d["day"] as? String) == s.today

        if sameDay, let missions = d["missions"] as? [[String: Any]] {
            for i in 0..<min(3, missions.count) {
                s.cur[i] = max(0, min(maxCount[i], int(missions[i]["cur"])))
            }
        }

        if let puzzles = d["puzzles"] as? [String: Any], let p = puzzles[s.today] as? [String: Any] {
            let opts = (p["opts"] as? [[String: Any]] ?? []).map {
                TotPuzzle.Option(label: $0["s"] as? String ?? "", move: $0["u"] as? String ?? "")
            }
            s.puzzle = TotPuzzle(
                goal: p["goal"] as? String ?? "",
                fen: p["fen"] as? String ?? "",
                correct: p["correct"] as? String ?? "",
                options: opts
            )
        }
        let correct = s.puzzle?.correct ?? ""

        let widgetAnswer = defaults.string(forKey: TotStore.answerPrefix + s.today)
        let appAnswer = sameDay ? (d["answered"] as? String ?? "") : ""
        let solvedInApp = sameDay && bool(d["solvedToday"])
        let solvedOnWidget = widgetAnswer != nil && !correct.isEmpty && widgetAnswer == correct

        if solvedInApp {
            s.answer = correct
        } else if let w = widgetAnswer {
            s.answer = w
        } else if !appAnswer.isEmpty {
            s.answer = appAnswer
        }
        s.solved = solvedInApp || solvedOnWidget

        // Giải đúng trên widget khi app chưa kịp ghi nhận: tính luôn vào nhiệm vụ.
        if solvedOnWidget && !solvedInApp {
            s.cur[2] = 1
            if !(sameDay && bool(d["puzzleCounted"])) {
                s.cur[1] = min(maxCount[1], s.cur[1] + 1)
            }
        }

        s.activeToday = (0..<3).contains { s.cur[$0] >= maxCount[$0] }

        let lastActive = d["lastActive"] as? String ?? ""
        let stored = max(0, int(d["streak"]))
        if s.activeToday {
            if lastActive == s.today {
                s.streak = max(stored, 1)
            } else if lastActive == yesterday {
                s.streak = stored + 1
            } else {
                s.streak = 1
            }
        } else {
            s.streak = lastActive == yesterday ? stored : 0
        }

        let active = Set(d["active"] as? [String] ?? [])
        let cal = TotStore.calendar
        let dow = (cal.component(.weekday, from: now) + 5) % 7 // Thứ Hai = 0
        for i in 0..<7 {
            let offset = i - dow
            if offset > 0 {
                s.week[i] = .future
            } else if offset == 0 {
                s.week[i] = s.activeToday ? .on : .now
            } else {
                s.week[i] = active.contains(TotStore.dayKey(now, offset: offset)) ? .on : .off
            }
        }

        if let remind = d["remind"] as? [String: Any] {
            if let on = remind["on"] as? NSNumber { s.remindOn = on.boolValue }
            if let t = remind["time"] as? String, t.range(of: "^\\d\\d:\\d\\d$", options: .regularExpression) != nil {
                s.remindTime = t
            }
        }
        let hm = cal.dateComponents([.hour, .minute], from: now)
        let minutes = (hm.hour ?? 0) * 60 + (hm.minute ?? 0)
        s.hoursLeft = (24 * 60 - minutes) / 60
        if s.activeToday {
            s.remind = .done
        } else if s.remindOn && minutes >= s.remindMinutes {
            s.remind = .urgent
        } else {
            s.remind = .wait
        }

        return s
    }
}
