package com.totchess.app.widget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.net.Uri;
import android.view.View;
import android.widget.RemoteViews;

import com.totchess.app.MainActivity;
import com.totchess.app.R;

import org.json.JSONArray;
import org.json.JSONObject;

/** Dựng RemoteViews cho 4 widget và cập nhật tất cả cùng lúc. */
final class Widgets {
    static final String ACTION_ANSWER = "com.totchess.app.widget.ANSWER";
    static final String EXTRA_MOVE = "move";
    static final String EXTRA_DAY = "day";

    private static final int LEAF = 0xFF4FCF86;
    private static final int BONE = 0xFFEFE9D8;
    private static final int MUTE = 0xFF9DB3A4;
    private static final int BRASS = 0xFFE9AA42;
    private static final int OPT_INK = 0xFF07100B;

    private static final int[] DOT_IDS = {R.id.dot0, R.id.dot1, R.id.dot2, R.id.dot3, R.id.dot4, R.id.dot5, R.id.dot6};
    private static final int[] DOT_RES = {R.drawable.widget_dot_off, R.drawable.widget_dot_on, R.drawable.widget_dot_now, R.drawable.widget_dot_fut};
    private static final int[] OPT_IDS = {R.id.pz_o0, R.id.pz_o1, R.id.pz_o2};
    private static final int[] MS_LABEL = {R.id.ms_l0, R.id.ms_l1, R.id.ms_l2};
    private static final int[] MS_BAR = {R.id.ms_p0, R.id.ms_p1, R.id.ms_p2};
    private static final int[] MS_COUNT = {R.id.ms_c0, R.id.ms_c1, R.id.ms_c2};

    private Widgets() {}

    static void updateAll(Context context) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(context);
        TotState s = TotState.load(context);
        push(context, mgr, StreakWidget.class, streak(context, s));
        push(context, mgr, RemindWidget.class, remind(context, s));
        push(context, mgr, PuzzleWidget.class, puzzle(context, s));
        push(context, mgr, MissionsWidget.class, missions(context, s));
    }

    private static void push(Context context, AppWidgetManager mgr, Class<?> provider, RemoteViews views) {
        int[] ids = mgr.getAppWidgetIds(new ComponentName(context, provider));
        if (ids != null && ids.length > 0) mgr.updateAppWidget(ids, views);
    }

    private static PendingIntent openApp(Context context) {
        Intent intent = new Intent(context, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return PendingIntent.getActivity(context, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static RemoteViews streak(Context context, TotState s) {
        RemoteViews v = new RemoteViews(context.getPackageName(), R.layout.widget_streak);
        v.setTextViewText(R.id.streak_n, String.valueOf(s.streak));
        v.setTextViewText(R.id.streak_u, context.getString(s.streak > 0 ? R.string.w_streak_days : R.string.w_streak_start));
        for (int i = 0; i < 7; i++) v.setImageViewResource(DOT_IDS[i], DOT_RES[s.week[i]]);
        v.setOnClickPendingIntent(android.R.id.background, openApp(context));
        return v;
    }

    private static RemoteViews remind(Context context, TotState s) {
        RemoteViews v = new RemoteViews(context.getPackageName(), R.layout.widget_remind);
        String big;
        String sub;
        int color = BONE;
        int titleColor = MUTE;
        int background = R.drawable.widget_bg;
        if (s.remind == TotState.REMIND_DONE) {
            big = context.getString(R.string.w_remind_done);
            sub = s.remindOn ? context.getString(R.string.w_remind_tomorrow, s.remindTime) : context.getString(R.string.w_remind_tomorrow_off);
            color = LEAF;
        } else if (s.remind == TotState.REMIND_URGENT) {
            big = s.hoursLeft >= 1 ? context.getString(R.string.w_remind_hours, s.hoursLeft) : context.getString(R.string.w_remind_soon);
            sub = s.streak > 0 ? context.getString(R.string.w_remind_keep, s.streak) : context.getString(R.string.w_remind_begin);
            color = BRASS;
            titleColor = BRASS;
            background = R.drawable.widget_bg_urgent;
        } else {
            big = s.remindTime;
            sub = context.getString(s.remindOn ? R.string.w_remind_wait : R.string.w_remind_off);
        }
        v.setTextViewText(R.id.rem_n, big);
        v.setTextViewText(R.id.rem_u, sub);
        v.setTextColor(R.id.rem_n, color);
        v.setTextColor(R.id.rem_t, titleColor);
        v.setInt(android.R.id.background, "setBackgroundResource", background);
        v.setOnClickPendingIntent(android.R.id.background, openApp(context));
        return v;
    }

    private static RemoteViews missions(Context context, TotState s) {
        RemoteViews v = new RemoteViews(context.getPackageName(), R.layout.widget_missions);
        v.setTextViewText(R.id.ms_count, s.doneCount() + "/3");
        for (int i = 0; i < 3; i++) {
            boolean done = s.cur[i] >= TotState.MAX[i];
            v.setProgressBar(MS_BAR[i], TotState.MAX[i], s.cur[i], false);
            v.setTextViewText(MS_COUNT[i], s.cur[i] + "/" + TotState.MAX[i]);
            v.setTextColor(MS_LABEL[i], done ? LEAF : BONE);
            v.setTextColor(MS_COUNT[i], done ? LEAF : MUTE);
        }
        v.setOnClickPendingIntent(android.R.id.background, openApp(context));
        return v;
    }

    private static RemoteViews puzzle(Context context, TotState s) {
        RemoteViews v = new RemoteViews(context.getPackageName(), R.layout.widget_puzzle);
        PendingIntent open = openApp(context);
        v.setOnClickPendingIntent(android.R.id.background, open);
        v.setOnClickPendingIntent(R.id.pz_board, open);

        JSONArray opts = s.puzzle == null ? null : s.puzzle.optJSONArray("opts");
        if (s.puzzle == null || opts == null || opts.length() < 3) {
            v.setTextViewText(R.id.pz_goal, context.getString(R.string.w_puzzle_empty));
            v.setViewVisibility(R.id.pz_opts, View.GONE);
            v.setViewVisibility(R.id.pz_board, View.GONE);
            v.setTextViewText(R.id.pz_res, "");
            return v;
        }

        v.setViewVisibility(R.id.pz_opts, View.VISIBLE);
        v.setViewVisibility(R.id.pz_board, View.VISIBLE);
        v.setTextViewText(R.id.pz_goal, s.puzzle.optString("goal"));
        v.setImageViewBitmap(R.id.pz_board, board(context, s.puzzle.optString("fen")));

        String correct = s.puzzle.optString("correct");
        boolean answered = s.answer != null;
        for (int i = 0; i < 3; i++) {
            JSONObject o = opts.optJSONObject(i);
            String move = o == null ? "" : o.optString("u");
            v.setTextViewText(OPT_IDS[i], o == null ? "" : o.optString("s"));
            int bg = R.drawable.widget_opt;
            if (answered) {
                if (move.equals(correct)) bg = R.drawable.widget_opt_right;
                else if (move.equals(s.answer)) bg = R.drawable.widget_opt_wrong;
                else bg = R.drawable.widget_opt_idle;
            }
            v.setInt(OPT_IDS[i], "setBackgroundResource", bg);
            v.setTextColor(OPT_IDS[i], OPT_INK);
            if (answered) {
                v.setOnClickPendingIntent(OPT_IDS[i], open);
            } else {
                Intent intent = new Intent(context, PuzzleWidget.class)
                    .setAction(ACTION_ANSWER)
                    .setData(Uri.parse("tot://answer/" + s.today + "/" + move))
                    .putExtra(EXTRA_MOVE, move)
                    .putExtra(EXTRA_DAY, s.today);
                v.setOnClickPendingIntent(OPT_IDS[i],
                    PendingIntent.getBroadcast(context, i + 1, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
            }
        }
        int result = !answered ? R.string.w_puzzle_hint : s.solved ? R.string.w_puzzle_right : R.string.w_puzzle_wrong;
        v.setTextViewText(R.id.pz_res, context.getString(result));
        return v;
    }

    /** Vẽ thế cờ từ FEN, bên tới lượt đi nằm phía dưới, giống trong app. */
    private static Bitmap board(Context context, String fen) {
        final int size = 400;
        final float sq = size / 8f;
        Bitmap bitmap = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bitmap);
        Path clip = new Path();
        clip.addRoundRect(new RectF(0, 0, size, size), 22, 22, Path.Direction.CW);
        canvas.clipPath(clip);

        String[] parts = fen.trim().split("\\s+");
        boolean blackBottom = parts.length > 1 && "b".equals(parts[1]);
        char[][] grid = new char[8][8]; // grid[0] là hàng 8
        String[] rows = parts[0].split("/");
        for (int r = 0; r < 8 && r < rows.length; r++) {
            int f = 0;
            for (int i = 0; i < rows[r].length() && f < 8; i++) {
                char c = rows[r].charAt(i);
                if (Character.isDigit(c)) f += c - '0';
                else grid[r][f++] = c;
            }
        }

        Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
        float inset = sq * 0.07f;
        for (int row = 0; row < 8; row++) {
            for (int col = 0; col < 8; col++) {
                int r = blackBottom ? 7 - row : row;
                int f = blackBottom ? 7 - col : col;
                paint.setColor((r + f) % 2 == 0 ? 0xFFB9CDB0 : 0xFF2F6145);
                canvas.drawRect(col * sq, row * sq, (col + 1) * sq, (row + 1) * sq, paint);
                int res = pieceRes(grid[r][f]);
                if (res != 0) {
                    Bitmap piece = BitmapFactory.decodeResource(context.getResources(), res);
                    if (piece != null) {
                        canvas.drawBitmap(piece, null,
                            new RectF(col * sq + inset, row * sq + inset, (col + 1) * sq - inset, (row + 1) * sq - inset), paint);
                    }
                }
            }
        }
        return bitmap;
    }

    private static int pieceRes(char c) {
        switch (c) {
            case 'P': return R.drawable.pc_wp;
            case 'N': return R.drawable.pc_wn;
            case 'B': return R.drawable.pc_wb;
            case 'R': return R.drawable.pc_wr;
            case 'Q': return R.drawable.pc_wq;
            case 'K': return R.drawable.pc_wk;
            case 'p': return R.drawable.pc_bp;
            case 'n': return R.drawable.pc_bn;
            case 'b': return R.drawable.pc_bb;
            case 'r': return R.drawable.pc_br;
            case 'q': return R.drawable.pc_bq;
            case 'k': return R.drawable.pc_bk;
            default: return 0;
        }
    }
}
