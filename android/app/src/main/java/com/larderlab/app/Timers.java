package com.larderlab.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import java.util.HashSet;
import java.util.Set;
import org.json.JSONArray;

/** Kitchen timers. The system's alarm clock rings them, so they work with the app closed or behind YouTube. */
public class Timers extends BroadcastReceiver {
    private static final String RING = "com.larderlab.app.RING";
    private static final String STOP = "com.larderlab.app.STOP";
    private static final String RUNNING = "timers_running";
    private static final String DONE = "timers_done";

    private static NotificationManager notes(Context c) {
        return (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    }

    private static SharedPreferences stopped(Context c) {
        return c.getSharedPreferences("timers", Context.MODE_PRIVATE);
    }

    static void channels(Context c) {
        NotificationChannel run = new NotificationChannel(RUNNING, "Timers counting down", NotificationManager.IMPORTANCE_LOW);
        NotificationChannel done = new NotificationChannel(DONE, "Timer finished", NotificationManager.IMPORTANCE_HIGH);
        Uri sound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
        if (sound == null) sound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
        done.setSound(sound, new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
        done.enableVibration(true);
        done.setVibrationPattern(new long[]{0, 500, 300, 500});
        notes(c).createNotificationChannel(run);
        notes(c).createNotificationChannel(done);
    }

    static boolean canNotify(Context c) {
        if (!notes(c).areNotificationsEnabled()) return false;
        NotificationChannel ch = notes(c).getNotificationChannel(DONE);
        return ch == null || ch.getImportance() != NotificationManager.IMPORTANCE_NONE;
    }

    private static PendingIntent tell(Context c, String action, String id, String label) {
        Intent i = new Intent(c, Timers.class).setAction(action).setData(Uri.parse("timer:" + Uri.encode(id)));
        i.putExtra("id", id);
        i.putExtra("label", label);
        return PendingIntent.getBroadcast(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static PendingIntent open(Context c) {
        Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static Notification.Action stop(Context c, String id, String label) {
        return new Notification.Action.Builder(null, "Stop", tell(c, STOP, id, label)).build();
    }

    static void set(Context c, String id, String label, long end) {
        channels(c);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent ring = tell(c, RING, id, label);
        if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setAlarmClock(new AlarmManager.AlarmClockInfo(end, open(c)), ring);
        else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, end, ring);
        Notification n = new Notification.Builder(c, RUNNING)
                .setSmallIcon(R.drawable.ic_timer).setContentTitle(label).setContentText("Hearth timer")
                .setWhen(end).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true)
                .setOngoing(true).setOnlyAlertOnce(true).setCategory(Notification.CATEGORY_PROGRESS)
                .setContentIntent(open(c)).addAction(stop(c, id, label)).build();
        notes(c).notify(id, 1, n);
    }

    static void cancel(Context c, String id) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        am.cancel(tell(c, RING, id, ""));
        notes(c).cancel(id, 1);
    }

    /** Timers stopped from their notification, so the page can drop them too. Reading the list clears it. */
    static String takeStopped(Context c) {
        Set<String> s = stopped(c).getStringSet("stopped", new HashSet<>());
        String out = new JSONArray(s).toString();
        if (!s.isEmpty()) stopped(c).edit().remove("stopped").apply();
        return out;
    }

    @Override
    public void onReceive(Context c, Intent i) {
        String id = i.getStringExtra("id");
        String label = i.getStringExtra("label");
        if (id == null) return;
        if (STOP.equals(i.getAction())) {
            cancel(c, id);
            Set<String> s = new HashSet<>(stopped(c).getStringSet("stopped", new HashSet<>()));
            s.add(id);
            stopped(c).edit().putStringSet("stopped", s).apply();
            return;
        }
        channels(c);
        Notification n = new Notification.Builder(c, DONE)
                .setSmallIcon(R.drawable.ic_timer).setContentTitle("Time’s up").setContentText(label)
                .setCategory(Notification.CATEGORY_ALARM).setVisibility(Notification.VISIBILITY_PUBLIC)
                .setAutoCancel(true).setTimeoutAfter(180000)
                .setContentIntent(open(c)).setDeleteIntent(tell(c, STOP, id, label)).addAction(stop(c, id, label)).build();
        n.flags |= Notification.FLAG_INSISTENT;
        notes(c).notify(id, 1, n);
    }
}
