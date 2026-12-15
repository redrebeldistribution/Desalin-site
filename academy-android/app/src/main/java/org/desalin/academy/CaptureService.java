package org.desalin.academy;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.PixelFormat;
import android.hardware.display.DisplayManager;
import android.hardware.display.VirtualDisplay;
import android.media.Image;
import android.media.ImageReader;
import android.media.projection.MediaProjection;
import android.media.projection.MediaProjectionManager;
import android.os.Build;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.IBinder;
import android.util.Base64;
import android.util.DisplayMetrics;
import android.view.WindowManager;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.nio.ByteBuffer;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.TimeZone;

/**
 * Screen capture while learning. Started only after the student accepts Android's own screen-recording prompt.
 * While it runs Android shows its recording icon and this service shows a notification.
 * Pictures are taken ONLY while the student is away from the Academy during a learning page (the page says so with
 * setLearning): one after about 1 second, then every 10 seconds, at most 6. They stay in memory until the Academy
 * page collects them (takeShots), encrypts them with the student's key and stores them for the parent; nothing is
 * written to the phone's storage. The same rules as on a computer (academy/js/capture.js).
 */
public class CaptureService extends Service {
    interface Listener { void result(boolean ok, String reason); void ended(); }

    static volatile Listener listener;
    static volatile boolean learning;
    private static volatile CaptureService inst;
    private static final List<String[]> shots = new ArrayList<>();
    static final int AWAY_FIRST_MS = 1000, AWAY_EVERY_MS = 10000, AWAY_MAX = 6, KEEP_MAX = 24, WIDTH = 720;

    private MediaProjection projection;
    private VirtualDisplay display;
    private ImageReader reader;
    private HandlerThread thread;
    private Handler handler;
    private Image last;
    private boolean away, stopping;
    private int awayShots;
    private int w, h;

    static boolean isActive() { CaptureService s = inst; return s != null && s.projection != null; }

    static void stop(Context c) { c.stopService(new Intent(c, CaptureService.class)); }

    static void setAway(boolean a) {
        CaptureService s = inst;
        if (s == null || s.handler == null) return;
        s.handler.post(() -> {
            s.handler.removeCallbacks(s.shot);
            s.away = a && learning;
            if (s.away) { s.awayShots = 0; s.handler.postDelayed(s.shot, AWAY_FIRST_MS); }
        });
    }

    static String takeShots() {
        JSONArray out = new JSONArray();
        synchronized (shots) {
            try {
                for (String[] x : shots) out.put(new JSONObject().put("at", x[0]).put("img", x[1]));
            } catch (Exception ignored) { }
            shots.clear();
        }
        return out.toString();
    }

    private final Runnable shot = new Runnable() {
        @Override public void run() {
            if (!away || awayShots >= AWAY_MAX) return;
            String img = last != null ? jpeg(last) : null;
            if (img != null) {
                synchronized (shots) {
                    shots.add(new String[] { now(), img });
                    while (shots.size() > KEEP_MAX) shots.remove(0);
                }
                awayShots++;
            }
            if (awayShots < AWAY_MAX) handler.postDelayed(this, AWAY_EVERY_MS);
        }
    };

    @Override public IBinder onBind(Intent i) { return null; }

    @Override
    @SuppressWarnings("deprecation")
    public int onStartCommand(Intent intent, int flags, int startId) {
        // Android 10+ requires the foreground notification before the screen-capture token is used.
        Notification n = notification();
        if (Build.VERSION.SDK_INT >= 29) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION);
        else startForeground(1, n);

        if (projection != null) { report(true, "ok"); return START_NOT_STICKY; }
        Intent data = intent == null ? null : (Build.VERSION.SDK_INT >= 33 ? intent.getParcelableExtra("data", Intent.class) : intent.getParcelableExtra("data"));
        int code = intent == null ? 0 : intent.getIntExtra("code", 0);
        if (data == null) { report(false, "error"); stopSelf(); return START_NOT_STICKY; }

        thread = new HandlerThread("desalin-capture");
        thread.start();
        handler = new Handler(thread.getLooper());
        try {
            MediaProjectionManager mpm = (MediaProjectionManager) getSystemService(MEDIA_PROJECTION_SERVICE);
            projection = mpm.getMediaProjection(code, data);
            if (projection == null) throw new IllegalStateException("no projection");
            projection.registerCallback(new MediaProjection.Callback() {
                @Override public void onStop() { handler.post(() -> { if (!stopping) { cleanup(); Listener l = listener; if (l != null) l.ended(); stopSelf(); } }); }
            }, handler);

            DisplayMetrics m = new DisplayMetrics();
            ((WindowManager) getSystemService(WINDOW_SERVICE)).getDefaultDisplay().getRealMetrics(m);
            float scale = Math.min(1f, WIDTH / (float) m.widthPixels);
            w = Math.max(2, Math.round(m.widthPixels * scale));
            h = Math.max(2, Math.round(m.heightPixels * scale));
            reader = ImageReader.newInstance(w, h, PixelFormat.RGBA_8888, 3);
            reader.setOnImageAvailableListener(r -> {
                Image img;
                try { img = r.acquireLatestImage(); } catch (Exception e) { return; }
                if (img == null) return;
                if (last != null) last.close();
                last = img;   // keep only the newest frame; a picture is made from it only when one is due
            }, handler);
            display = projection.createVirtualDisplay("desalin-academy", w, h, m.densityDpi,
                DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, reader.getSurface(), null, handler);
            inst = this;
            report(true, "ok");
        } catch (Exception e) {
            cleanup();
            report(false, "error");
            stopSelf();
        }
        return START_NOT_STICKY;
    }

    private void report(boolean ok, String reason) { Listener l = listener; if (l != null) l.result(ok, reason); }

    private String jpeg(Image img) {
        try {
            Image.Plane p = img.getPlanes()[0];
            ByteBuffer buf = p.getBuffer();
            buf.rewind();
            int pixel = p.getPixelStride(), row = p.getRowStride(), pad = row - pixel * w;
            Bitmap full = Bitmap.createBitmap(w + pad / pixel, h, Bitmap.Config.ARGB_8888);
            full.copyPixelsFromBuffer(buf);
            Bitmap bmp = pad == 0 ? full : Bitmap.createBitmap(full, 0, 0, w, h);
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            bmp.compress(Bitmap.CompressFormat.JPEG, 60, out);
            if (bmp != full) bmp.recycle();
            full.recycle();
            return "data:image/jpeg;base64," + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
        } catch (Exception e) { return null; }
    }

    private static String now() {
        SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US);
        f.setTimeZone(TimeZone.getTimeZone("UTC"));
        return f.format(new Date());
    }

    @SuppressWarnings("deprecation")
    private Notification notification() {
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("capture", "Screen sharing while learning", NotificationManager.IMPORTANCE_LOW);
            ch.setDescription("Shown while the Academy can see the screen");
            nm.createNotificationChannel(ch);
            b = new Notification.Builder(this, "capture");
        } else b = new Notification.Builder(this);
        PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
            Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        return b.setSmallIcon(R.drawable.ic_stat)
            .setContentTitle("Desalin Academy — screen sharing is on")
            .setContentText("Pictures are taken only if you leave the Academy while learning.")
            .setStyle(new Notification.BigTextStyle().bigText("Pictures are taken only if you leave the Academy during a lesson or test. Only your parent can see them; they are deleted after 30 days. Sharing stops when you log out or close the app."))
            .setContentIntent(open)
            .setOngoing(true)
            .build();
    }

    private void cleanup() {
        stopping = true;
        inst = null;
        if (handler != null) handler.removeCallbacks(shot);
        if (display != null) { display.release(); display = null; }
        if (last != null) { try { last.close(); } catch (Exception ignored) { } last = null; }
        if (reader != null) { reader.close(); reader = null; }
        if (projection != null) { try { projection.stop(); } catch (Exception ignored) { } projection = null; }
    }

    @Override public void onTaskRemoved(Intent root) { stopSelf(); }

    @Override
    public void onDestroy() {
        if (handler != null) handler.post(this::cleanup); else cleanup();
        if (thread != null) thread.quitSafely();
        super.onDestroy();
    }
}
