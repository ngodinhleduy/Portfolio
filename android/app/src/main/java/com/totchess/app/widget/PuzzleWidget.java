package com.totchess.app.widget;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

public class PuzzleWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        Widgets.updateAll(context);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        if (Widgets.ACTION_ANSWER.equals(intent.getAction())) {
            String move = intent.getStringExtra(Widgets.EXTRA_MOVE);
            String day = intent.getStringExtra(Widgets.EXTRA_DAY);
            TotState s = TotState.load(context);
            // Một lượt mỗi ngày: bỏ qua nếu đã trả lời, hoặc nút bấm thuộc về ngày cũ.
            if (move != null && s.today.equals(day) && s.answer == null) {
                SharedPreferences sp = TotState.prefs(context);
                sp.edit().putString(TotState.KEY_ANSWER + day, move).apply();
            }
            Widgets.updateAll(context);
            return;
        }
        super.onReceive(context, intent);
    }
}
