import AppIntents
import SwiftUI
import WidgetKit

// MARK: - Màu và kiểu chữ dùng chung

extension Color {
    init(hex: UInt32) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255,
            green: Double((hex >> 8) & 0xFF) / 255,
            blue: Double(hex & 0xFF) / 255,
            opacity: 1
        )
    }

    static let totInk = Color(hex: 0x0A1710)
    static let totBone = Color(hex: 0xEFE9D8)
    static let totMute = Color(hex: 0x9DB3A4)
    static let totLeaf = Color(hex: 0x4FCF86)
    static let totBrass = Color(hex: 0xE9AA42)
    static let totClay = Color(hex: 0xF0705A)
    static let totLine = Color(hex: 0x16301F)
    static let totOptInk = Color(hex: 0x07100B)
}

private struct Eyebrow: View {
    let text: String
    var color: Color = .totMute

    var body: some View {
        Text(text)
            .font(.system(size: 12, weight: .bold))
            .kerning(0.7)
            .foregroundStyle(color)
            .lineLimit(1)
            .minimumScaleFactor(0.8)
    }
}

private func gradient(_ top: UInt32) -> LinearGradient {
    LinearGradient(colors: [Color(hex: top), .totInk], startPoint: .topLeading, endPoint: .bottomTrailing)
}

// MARK: - Timeline

struct TotEntry: TimelineEntry {
    let date: Date
    let state: TotState
}

struct TotProvider: TimelineProvider {
    func placeholder(in context: Context) -> TotEntry {
        TotEntry(date: Date(), state: TotState.load())
    }

    func getSnapshot(in context: Context, completion: @escaping (TotEntry) -> Void) {
        completion(TotEntry(date: Date(), state: TotState.load()))
    }

    /// Dựng sẵn trạng thái cho 24 giờ tới: mỗi đầu giờ (số giờ còn lại, sang ngày mới)
    /// và đúng giờ nhắc. Nhờ vậy widget tự đổi mà không cần app chạy nền.
    func getTimeline(in context: Context, completion: @escaping (Timeline<TotEntry>) -> Void) {
        let now = Date()
        let cal = TotStore.calendar
        var dates: Set<Date> = [now]

        let startOfHour = cal.dateInterval(of: .hour, for: now)?.start ?? now
        for h in 1...24 {
            if let d = cal.date(byAdding: .hour, value: h, to: startOfHour) { dates.insert(d) }
        }

        let remind = TotState.load(at: now).remindMinutes
        let startOfDay = cal.startOfDay(for: now)
        for dayOffset in 0...1 {
            if let day = cal.date(byAdding: .day, value: dayOffset, to: startOfDay),
               let d = cal.date(byAdding: .minute, value: remind, to: day),
               d > now, d.timeIntervalSince(now) < 24 * 3600 {
                dates.insert(d)
            }
        }

        let entries = dates.sorted().map { TotEntry(date: $0, state: TotState.load(at: $0)) }
        completion(Timeline(entries: entries, policy: .atEnd))
    }
}

// MARK: - Chuỗi ngày

struct StreakView: View {
    let state: TotState

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Eyebrow(text: "CHUỖI", color: .totBrass)
            Spacer(minLength: 4)
            Text("\(state.streak)")
                .font(.system(size: 46, weight: .bold, design: .rounded))
                .foregroundStyle(Color.totBone)
                .lineLimit(1)
                .minimumScaleFactor(0.5)
            Text(state.streak > 0 ? "ngày liên tiếp" : "bắt đầu hôm nay")
                .font(.system(size: 13))
                .foregroundStyle(Color.totMute)
                .lineLimit(1)
                .minimumScaleFactor(0.8)
            Spacer(minLength: 8)
            HStack(spacing: 5) {
                ForEach(0..<7, id: \.self) { i in
                    dot(state.week[i])
                }
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Tuần này học \(state.week.filter { $0 == .on }.count) ngày")
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
        .containerBackground(for: .widget) { gradient(0x1A4029) }
    }

    @ViewBuilder
    private func dot(_ kind: TotState.Dot) -> some View {
        switch kind {
        case .on:
            Circle().fill(Color.totLeaf).frame(width: 12, height: 12)
        case .off:
            Circle().fill(Color.totLine).frame(width: 12, height: 12)
        case .now:
            Circle().strokeBorder(Color.totBrass, lineWidth: 2).frame(width: 12, height: 12)
        case .future:
            Circle().strokeBorder(Color(hex: 0x2A4A37), lineWidth: 2).frame(width: 12, height: 12)
        }
    }
}

struct StreakWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "TotStreak", provider: TotProvider()) { entry in
            StreakView(state: entry.state)
        }
        .configurationDisplayName("Chuỗi ngày")
        .description("Số ngày học liên tiếp và 7 ngày của tuần này.")
        .supportedFamilies([.systemSmall])
    }
}

// MARK: - Nhắc học

struct RemindView: View {
    let state: TotState

    private var big: String {
        switch state.remind {
        case .done: return "Xong"
        case .urgent: return state.hoursLeft >= 1 ? "Còn \(state.hoursLeft) giờ" : "Dưới 1 giờ"
        case .wait: return state.remindTime
        }
    }

    private var sub: String {
        switch state.remind {
        case .done:
            return state.remindOn ? "Hẹn mai lúc \(state.remindTime)" : "Hẹn gặp lại ngày mai"
        case .urgent:
            return state.streak > 0 ? "để giữ chuỗi \(state.streak) ngày" : "để bắt đầu chuỗi"
        case .wait:
            return state.remindOn ? "Sẽ nhắc bạn học" : "Nhắc học đang tắt"
        }
    }

    private var tone: Color {
        switch state.remind {
        case .done: return .totLeaf
        case .urgent: return .totBrass
        case .wait: return .totBone
        }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Eyebrow(text: "NHẮC HỌC", color: state.remind == .urgent ? .totBrass : .totMute)
            Spacer(minLength: 4)
            Text(big)
                .font(.system(size: 30, weight: .bold, design: .rounded))
                .foregroundStyle(tone)
                .lineLimit(1)
                .minimumScaleFactor(0.6)
            Text(sub)
                .font(.system(size: 13))
                .foregroundStyle(Color.totMute)
                .lineLimit(2)
                .minimumScaleFactor(0.8)
                .padding(.top, 2)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
        .containerBackground(for: .widget) {
            if state.remind == .urgent { gradient(0x3A2A0B) } else { Color.totInk }
        }
    }
}

struct RemindWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "TotRemind", provider: TotProvider()) { entry in
            RemindView(state: entry.state)
        }
        .configurationDisplayName("Nhắc học")
        .description("Giờ nhắc học và thời gian còn lại để giữ chuỗi.")
        .supportedFamilies([.systemSmall])
    }
}

// MARK: - Nhiệm vụ

struct MissionsView: View {
    let state: TotState
    private let labels = ["Học 1 bài", "Giải 3 thế cờ", "Giải câu đố hôm nay"]

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack {
                Eyebrow(text: "NHIỆM VỤ HÔM NAY")
                Spacer()
                Text("\(state.doneCount)/3")
                    .font(.system(size: 14, weight: .bold))
                    .foregroundStyle(Color.totBone)
            }
            Spacer(minLength: 6)
            ForEach(0..<3, id: \.self) { i in
                row(i)
                if i < 2 { Spacer(minLength: 6) }
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
        .containerBackground(for: .widget) { Color.totInk }
    }

    private func row(_ i: Int) -> some View {
        let total = TotState.maxCount[i]
        let done = state.cur[i] >= total
        return HStack(alignment: .center, spacing: 12) {
            VStack(alignment: .leading, spacing: 4) {
                Text(labels[i])
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(done ? Color.totLeaf : Color.totBone)
                    .lineLimit(1)
                GeometryReader { geo in
                    ZStack(alignment: .leading) {
                        Capsule().fill(Color.totLine)
                        Capsule().fill(Color.totLeaf)
                            .frame(width: geo.size.width * CGFloat(state.cur[i]) / CGFloat(total))
                    }
                }
                .frame(height: 5)
            }
            Text("\(state.cur[i])/\(total)")
                .font(.system(size: 13, weight: .bold))
                .monospacedDigit()
                .foregroundStyle(done ? Color.totLeaf : Color.totMute)
                .frame(width: 30, alignment: .trailing)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(labels[i]): \(state.cur[i]) trên \(total)")
    }
}

struct MissionsWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "TotMissions", provider: TotProvider()) { entry in
            MissionsView(state: entry.state)
        }
        .configurationDisplayName("Nhiệm vụ")
        .description("Tiến độ 3 nhiệm vụ của hôm nay.")
        .supportedFamilies([.systemMedium])
    }
}

// MARK: - Nước đi hôm nay

/// Ghi câu trả lời bấm trên widget. Một lượt mỗi ngày; app đọc lại khi mở.
struct AnswerIntent: AppIntent {
    static let title: LocalizedStringResource = "Trả lời câu đố hôm nay"
    static let isDiscoverable = false

    @Parameter(title: "Ngày") var day: String
    @Parameter(title: "Nước đi") var move: String

    init() {}

    init(day: String, move: String) {
        self.day = day
        self.move = move
    }

    func perform() async throws -> some IntentResult {
        let state = TotState.load()
        // Bỏ qua nếu đã trả lời, hoặc nút bấm thuộc về ngày cũ.
        if state.today == day, state.answer == nil, !move.isEmpty {
            TotStore.defaults.set(move, forKey: TotStore.answerPrefix + day)
        }
        return .result()
    }
}

/// Vẽ thế cờ từ FEN, bên tới lượt đi nằm phía dưới, giống trong app.
struct BoardView: View {
    let fen: String

    private var grid: [[Character?]] {
        var out = [[Character?]](repeating: [Character?](repeating: nil, count: 8), count: 8)
        let rows = fen.split(separator: " ").first?.split(separator: "/") ?? []
        for (r, row) in rows.prefix(8).enumerated() {
            var f = 0
            for c in row where f < 8 {
                if let n = c.wholeNumberValue { f += n } else { out[r][f] = c; f += 1 }
            }
        }
        return out
    }

    private var blackBottom: Bool {
        let parts = fen.split(separator: " ")
        return parts.count > 1 && parts[1] == "b"
    }

    private func asset(_ c: Character) -> String {
        (c.isUppercase ? "pc_w" : "pc_b") + String(c).lowercased()
    }

    var body: some View {
        let g = grid
        let flip = blackBottom
        return GeometryReader { geo in
            let sq = min(geo.size.width, geo.size.height) / 8
            VStack(spacing: 0) {
                ForEach(0..<8, id: \.self) { row in
                    HStack(spacing: 0) {
                        ForEach(0..<8, id: \.self) { col in
                            let r = flip ? 7 - row : row
                            let f = flip ? 7 - col : col
                            ZStack {
                                Color(hex: (r + f) % 2 == 0 ? 0xB9CDB0 : 0x2F6145)
                                if let c = g[r][f] {
                                    Image(asset(c)).resizable().padding(sq * 0.07)
                                }
                            }
                            .frame(width: sq, height: sq)
                        }
                    }
                }
            }
        }
        .aspectRatio(1, contentMode: .fit)
        .clipShape(RoundedRectangle(cornerRadius: 8, style: .continuous))
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Thế cờ hôm nay")
    }
}

struct PuzzleView: View {
    let state: TotState

    var body: some View {
        Group {
            if let puzzle = state.puzzle, puzzle.options.count >= 3 {
                HStack(spacing: 12) {
                    BoardView(fen: puzzle.fen)
                    VStack(alignment: .leading, spacing: 0) {
                        Eyebrow(text: "NƯỚC NÀO TIẾP THEO?")
                        Text(puzzle.goal)
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundStyle(Color.totBone)
                            .lineLimit(2)
                            .minimumScaleFactor(0.85)
                            .padding(.top, 3)
                        Spacer(minLength: 6)
                        HStack(spacing: 6) {
                            ForEach(0..<3, id: \.self) { i in
                                option(puzzle.options[i], correct: puzzle.correct)
                            }
                        }
                        Text(result)
                            .font(.system(size: 12))
                            .foregroundStyle(Color.totMute)
                            .lineLimit(1)
                            .minimumScaleFactor(0.75)
                            .padding(.top, 6)
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
                }
            } else {
                VStack(alignment: .leading, spacing: 6) {
                    Eyebrow(text: "NƯỚC NÀO TIẾP THEO?")
                    Text("Mở Tốt một lần để nạp câu đố")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundStyle(Color.totBone)
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
            }
        }
        .containerBackground(for: .widget) { Color.totInk }
    }

    private var result: String {
        if state.answer == nil { return "Chọn một nước đi" }
        return state.solved ? "Chính xác. Câu mới vào ngày mai." : "Chưa đúng. Mở app để tự giải lại."
    }

    @ViewBuilder
    private func option(_ opt: TotPuzzle.Option, correct: String) -> some View {
        if let answer = state.answer {
            let fill: Color = opt.move == correct ? .totLeaf : opt.move == answer ? .totClay : Color(hex: 0x7A8A7E)
            pill(opt.label, fill: fill)
                .accessibilityLabel(opt.move == correct ? "\(opt.label), đáp án đúng" : opt.move == answer ? "\(opt.label), bạn đã chọn, chưa đúng" : opt.label)
        } else {
            Button(intent: AnswerIntent(day: state.today, move: opt.move)) {
                pill(opt.label, fill: .totBone)
            }
            .buttonStyle(.plain)
        }
    }

    private func pill(_ label: String, fill: Color) -> some View {
        Text(label)
            .font(.system(size: 13, weight: .bold))
            .foregroundStyle(Color.totOptInk)
            .lineLimit(1)
            .minimumScaleFactor(0.7)
            .padding(.horizontal, 4)
            .frame(maxWidth: .infinity, minHeight: 36)
            .background(Capsule().fill(fill))
    }
}

struct PuzzleWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "TotPuzzle", provider: TotProvider()) { entry in
            PuzzleView(state: entry.state)
        }
        .configurationDisplayName("Nước đi hôm nay")
        .description("Câu đố mỗi ngày, trả lời ngay trên màn hình chính.")
        .supportedFamilies([.systemMedium])
    }
}

// MARK: - Bundle

@main
struct TotWidgetsBundle: WidgetBundle {
    var body: some Widget {
        PuzzleWidget()
        StreakWidget()
        MissionsWidget()
        RemindWidget()
    }
}
