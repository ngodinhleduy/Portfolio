package com.totchess.app.widget;

import android.content.Context;
import android.content.SharedPreferences;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.Map;

/** Cầu nối giữa app web và widget: app gửi dữ liệu sang, và lấy về câu trả lời đã bấm trên widget. */
@CapacitorPlugin(name = "TotWidgets")
public class TotWidgetsPlugin extends Plugin {

    @PluginMethod
    public void sync(PluginCall call) {
        String data = call.getString("data");
        if (data == null) {
            call.reject("Thiếu data");
            return;
        }
        Context context = getContext();
        SharedPreferences sp = TotState.prefs(context);
        SharedPreferences.Editor edit = sp.edit().putString(TotState.KEY_DATA, data);
        String todayKey = TotState.KEY_ANSWER + TotState.dayKey(0);
        for (String key : sp.getAll().keySet()) {
            if (key.startsWith(TotState.KEY_ANSWER) && !key.equals(todayKey)) edit.remove(key);
        }
        edit.commit();
        Widgets.updateAll(context);
        call.resolve();
    }

    @PluginMethod
    public void pull(PluginCall call) {
        JSObject answers = new JSObject();
        for (Map.Entry<String, ?> e : TotState.prefs(getContext()).getAll().entrySet()) {
            if (e.getKey().startsWith(TotState.KEY_ANSWER) && e.getValue() instanceof String) {
                answers.put(e.getKey().substring(TotState.KEY_ANSWER.length()), (String) e.getValue());
            }
        }
        JSObject result = new JSObject();
        result.put("answers", answers);
        call.resolve(result);
    }
}
