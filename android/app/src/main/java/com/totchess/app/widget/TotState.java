package com.totchess.app.widget;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

/**
 * Trạng thái hiển thị của widget, tính từ dữ liệu app gửi sang lần gần nhất.
 * App có thể không mở trong nhiều ngày, nên mọi thứ phụ thuộc "hôm nay"
 * (nhiệm vụ, chuỗi, câu đố) được tính lại ở đây theo ngày hiện tại.
 */
final class TotState {
    static final String PREFS = "tot_widgets";
    static final String KEY_DATA = "data";
    static final String KEY_ANSWER = "ans_";
    static final int[] MAX = {1, 3, 1};

    static final int REMIND_WAIT = 0;
    static final int REMIND_URGENT = 1;
    static final int REMIND_DONE = 2;

    static final int DOT_OFF = 0;
    static final int DOT_ON = 1;
    static final int DOT_NOW = 2;
    static final int DOT_FUTURE = 3;

    String today;
    int streak;
    boolean activeToday;
    final int[] cur = new int[3];
    final int[] week = new int[7];
    boolean remindOn = true;
    String remindTime = "20:00";
    int remind = REMIND_WAIT;
    int hoursLeft;
    /** Câu đố của hôm nay, null nếu app chưa gửi dữ liệu cho ngày này. */
    JSONObject puzzle;
    /** Nước đã chọn (dạng e2e4), null nếu chưa trả lời. */
    String answer;
    boolean solved;

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static String dayKey(int offset) {
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DAY_OF_YEAR, offset);
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(cal.getTime());
    }

    static TotState load(Context context) {
        SharedPreferences sp = prefs(context);
        JSONObject d;
        try {
            d = new JSONObject(sp.getString(KEY_DATA, "{}"));
        } catch (JSONException e) {
            d = new JSONObject();
        }

        TotState s = new TotState();
        s.today = dayKey(0);
        String yesterday = dayKey(-1);
        boolean sameDay = s.today.equals(d.optString("day"));

        JSONArray missions = d.optJSONArray("missions");
        if (sameDay && missions != null) {
            for (int i = 0; i < 3; i++) {
                JSONObject m = missions.optJSONObject(i);
                if (m != null) s.cur[i] = Math.max(0, Math.min(MAX[i], m.optInt("cur")));
            }
        }

        JSONObject puzzles = d.optJSONObject("puzzles");
        s.puzzle = puzzles == null ? null : puzzles.optJSONObject(s.today);
        String correct = s.puzzle == null ? "" : s.puzzle.optString("correct");

        String widgetAnswer = sp.getString(KEY_ANSWER + s.today, null);
        String appAnswer = sameDay ? d.optString("answered", "") : "";
        boolean solvedInApp = sameDay && d.optBoolean("solvedToday");
        boolean solvedOnWidget = widgetAnswer != null && !correct.isEmpty() && widgetAnswer.equals(correct);

        if (solvedInApp) s.answer = correct;
        else if (widgetAnswer != null) s.answer = widgetAnswer;
        else if (!appAnswer.isEmpty()) s.answer = appAnswer;
        s.solved = solvedInApp || solvedOnWidget;

        // Giải đúng trên widget khi app chưa kịp ghi nhận: tính luôn vào nhiệm vụ.
        if (solvedOnWidget && !solvedInApp) {
            s.cur[2] = 1;
            if (!(sameDay && d.optBoolean("puzzleCounted"))) s.cur[1] = Math.min(MAX[1], s.cur[1] + 1);
        }

        s.activeToday = s.cur[0] >= MAX[0] || s.cur[1] >= MAX[1] || s.cur[2] >= MAX[2];

        String lastActive = d.optString("lastActive");
        int stored = Math.max(0, d.optInt("streak"));
        if (s.activeToday) {
            if (lastActive.equals(s.today)) s.streak = Math.max(stored, 1);
            else if (lastActive.equals(yesterday)) s.streak = stored + 1;
            else s.streak = 1;
        } else {
            s.streak = lastActive.equals(yesterday) ? stored : 0;
        }

        Set<String> active = new HashSet<>();
        JSONArray act = d.optJSONArray("active");
        if (act != null) for (int i = 0; i < act.length(); i++) active.add(act.optString(i));
        Calendar now = Calendar.getInstance();
        int dow = (now.get(Calendar.DAY_OF_WEEK) + 5) % 7; // Thứ Hai = 0
        for (int i = 0; i < 7; i++) {
            int offset = i - dow;
            if (offset > 0) s.week[i] = DOT_FUTURE;
            else if (offset == 0) s.week[i] = s.activeToday ? DOT_ON : DOT_NOW;
            else s.week[i] = active.contains(dayKey(offset)) ? DOT_ON : DOT_OFF;
        }

        JSONObject remind = d.optJSONObject("remind");
        if (remind != null) {
            s.remindOn = remind.optBoolean("on", true);
            String t = remind.optString("time", "20:00");
            if (t.matches("\\d\\d:\\d\\d")) s.remindTime = t;
        }
        int minutes = now.get(Calendar.HOUR_OF_DAY) * 60 + now.get(Calendar.MINUTE);
        int at = Integer.parseInt(s.remindTime.substring(0, 2)) * 60 + Integer.parseInt(s.remindTime.substring(3, 5));
        s.hoursLeft = (24 * 60 - minutes) / 60;
        if (s.activeToday) s.remind = REMIND_DONE;
        else if (s.remindOn && minutes >= at) s.remind = REMIND_URGENT;
        else s.remind = REMIND_WAIT;

        return s;
    }

    int doneCount() {
        int n = 0;
        for (int i = 0; i < 3; i++) if (cur[i] >= MAX[i]) n++;
        return n;
    }
}
