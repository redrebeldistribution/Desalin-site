package org.desalin.academy;

import android.Manifest;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.projection.MediaProjectionConfig;
import android.media.projection.MediaProjectionManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

/**
 * Desalin Academy for Android. Shows https://desalin.org/academy/ (so every website update reaches the app at once)
 * and gives it what a phone browser cannot do:
 *  - screen capture while learning (CaptureService): Android asks the student each time, shows its own recording
 *    icon and a notification; pictures are taken only while the student is away from the Academy;
 *  - read-aloud with the phone's own voices (TextToSpeech);
 *  - saving exported files to Downloads, printing, choosing files, and the microphone for spoken answers.
 * The page talks to the app through window.DesalinNative (see academy/js/capture.js and academy/js/ui.js).
 */
public class MainActivity extends Activity {
    static final String HOME = "https://desalin.org/academy/";
    static final int REQ_CAPTURE = 1, REQ_FILE = 2, REQ_MIC = 3, REQ_NOTIFY = 4;

    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private PermissionRequest pendingPermission;
    private TextToSpeech tts;
    private volatile boolean ttsReady;
    private final Handler ui = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(0xFF111111);
        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setSupportMultipleWindows(false);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " DesalinAcademyApp/2");
        web.addJavascriptInterface(new Bridge(), "DesalinNative");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (isAcademy(u)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;   // every other site opens in the phone's browser, never inside the Academy
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest req) {
                ui.post(() -> {
                    boolean audio = false;
                    for (String r : req.getResources()) if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r)) audio = true;
                    if (!audio || !isAcademy(req.getOrigin())) { req.deny(); return; }
                    if (Build.VERSION.SDK_INT < 23 || checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                        req.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE });
                    } else {
                        pendingPermission = req;
                        requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, REQ_MIC);
                    }
                });
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                try { startActivityForResult(params.createIntent(), REQ_FILE); }
                catch (Exception e) { fileCallback = null; return false; }
                return true;
            }
        });

        tts = new TextToSpeech(this, status -> ttsReady = status == TextToSpeech.SUCCESS);
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { js("window.__desalinNative&&__desalinNative.tts&&__desalinNative.tts(" + q(id) + ",'ok')"); }
            @Override public void onDone(String id) { }
            @Override @SuppressWarnings("deprecation") public void onError(String id) { js("window.__desalinNative&&__desalinNative.tts&&__desalinNative.tts(" + q(id) + ",'fail')"); }
            @Override public void onError(String id, int code) { onError(id); }
        });

        CaptureService.listener = new CaptureService.Listener() {
            @Override public void result(boolean ok, String reason) { js("window.__desalinNative&&__desalinNative.capture&&__desalinNative.capture(" + ok + "," + q(reason) + ")"); }
            @Override public void ended() { js("window.__desalinNative&&__desalinNative.ended&&__desalinNative.ended()"); }
        };

        if (state != null) web.restoreState(state);
        else {
            Uri start = getIntent() != null ? getIntent().getData() : null;
            web.loadUrl(start != null && isAcademy(start) ? start.toString() : HOME);
        }
    }

    static boolean isAcademy(Uri u) {
        return u != null && "https".equals(u.getScheme()) && "desalin.org".equals(u.getHost())
            && u.getPath() != null && u.getPath().startsWith("/academy");
    }

    /** A JavaScript string literal for a value. */
    static String q(String s) {
        if (s == null) return "null";
        return "'" + s.replace("\\", "\\\\").replace("'", "\\'").replace("\n", "\\n").replace("\r", "") + "'";
    }

    void js(String code) { ui.post(() -> { if (web != null) web.evaluateJavascript(code, null); }); }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        Uri u = intent.getData();
        if (u != null && isAcademy(u)) web.loadUrl(u.toString());
    }

    @Override protected void onStart() { super.onStart(); CaptureService.setAway(false); }
    @Override protected void onStop() { CaptureService.setAway(true); super.onStop(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }

    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    @Override
    protected void onDestroy() {
        if (isFinishing()) CaptureService.stop(this);
        if (tts != null) tts.shutdown();
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onActivityResult(int req, int result, Intent data) {
        super.onActivityResult(req, result, data);
        if (req == REQ_FILE) {
            if (fileCallback != null) fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            fileCallback = null;
        } else if (req == REQ_CAPTURE) {
            if (result != RESULT_OK || data == null) { CaptureService.listener.result(false, "declined"); return; }
            Intent svc = new Intent(this, CaptureService.class).putExtra("code", result).putExtra("data", data);
            try {
                if (Build.VERSION.SDK_INT >= 26) startForegroundService(svc); else startService(svc);
            } catch (Exception e) { CaptureService.listener.result(false, "error"); }
        }
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] perms, int[] grants) {
        super.onRequestPermissionsResult(req, perms, grants);
        if (req == REQ_MIC && pendingPermission != null) {
            if (grants.length > 0 && grants[0] == PackageManager.PERMISSION_GRANTED)
                pendingPermission.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE });
            else pendingPermission.deny();
            pendingPermission = null;
        } else if (req == REQ_NOTIFY) {
            askCapture();   // the notification answer does not matter: capture works either way
        }
    }

    void askCapture() {
        MediaProjectionManager mpm = (MediaProjectionManager) getSystemService(MEDIA_PROJECTION_SERVICE);
        Intent i = Build.VERSION.SDK_INT >= 34
            ? mpm.createScreenCaptureIntent(MediaProjectionConfig.createConfigForDefaultDisplay())   // whole screen only, never "a single app"
            : mpm.createScreenCaptureIntent();
        try { startActivityForResult(i, REQ_CAPTURE); } catch (Exception e) { CaptureService.listener.result(false, "error"); }
    }

    void saveDownload(String name, String mime, String text) {
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        String safe = name.replaceAll("[^A-Za-z0-9 ._()-]", "_");
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues v = new ContentValues();
                v.put(MediaStore.Downloads.DISPLAY_NAME, safe);
                v.put(MediaStore.Downloads.MIME_TYPE, mime == null || mime.isEmpty() ? "text/plain" : mime);
                v.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/Desalin Academy");
                Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (uri == null) throw new IllegalStateException("no uri");
                try (OutputStream o = getContentResolver().openOutputStream(uri)) { o.write(bytes); }
                toast("Saved in Downloads/Desalin Academy: " + safe);
            } else {
                File dir = new File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "Desalin Academy");
                dir.mkdirs();
                File f = new File(dir, safe);
                try (OutputStream o = new FileOutputStream(f)) { o.write(bytes); }
                toast("Saved: " + f.getAbsolutePath());
            }
        } catch (Exception e) { toast("Could not save the file: " + e.getMessage()); }
    }

    void toast(String m) { ui.post(() -> Toast.makeText(this, m, Toast.LENGTH_LONG).show()); }

    /** What the Academy page can call (window.DesalinNative). Runs on a background thread. */
    class Bridge {
        @JavascriptInterface public boolean isApp() { return true; }
        @JavascriptInterface public int version() { return 2; }

        // ---- screen capture ----
        @JavascriptInterface public boolean captureAvailable() { return true; }
        @JavascriptInterface public boolean captureActive() { return CaptureService.isActive(); }
        @JavascriptInterface public void setLearning(boolean on) { CaptureService.learning = on; }
        @JavascriptInterface public String takeShots() { return CaptureService.takeShots(); }
        @JavascriptInterface public void stopCapture() { CaptureService.stop(MainActivity.this); }
        @JavascriptInterface public void startCapture() {
            ui.post(() -> {
                if (CaptureService.isActive()) { CaptureService.listener.result(true, "ok"); return; }
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, REQ_NOTIFY);
                } else askCapture();
            });
        }

        // ---- read-aloud ----
        @JavascriptInterface public void speak(String id, String lang, String text, float rate) { speakWhenReady(id, lang, text, rate, 0); }
        @JavascriptInterface public void openVoiceSettings() {
            ui.post(() -> {
                try { startActivity(new Intent("com.android.settings.TTS_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
                catch (Exception e) { startActivity(new Intent(Settings.ACTION_SETTINGS)); }
            });
        }

        // ---- files and printing ----
        @JavascriptInterface public void saveFile(String name, String mime, String text) { saveDownload(name, mime, text); }
        @JavascriptInterface public void print() {
            ui.post(() -> {
                PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                if (pm != null && web != null) pm.print("Desalin Academy", web.createPrintDocumentAdapter("Desalin Academy"), new PrintAttributes.Builder().build());
            });
        }
    }

    void speakWhenReady(String id, String lang, String text, float rate, int tries) {
        if (!ttsReady) {
            if (tries < 15) ui.postDelayed(() -> speakWhenReady(id, lang, text, rate, tries + 1), 200);
            else js("window.__desalinNative&&__desalinNative.tts&&__desalinNative.tts(" + q(id) + ",'fail')");
            return;
        }
        Locale loc = Locale.forLanguageTag(lang == null ? "en" : lang);
        int avail = tts.isLanguageAvailable(loc);
        if (avail < TextToSpeech.LANG_AVAILABLE) {   // LANG_MISSING_DATA or LANG_NOT_SUPPORTED
            js("window.__desalinNative&&__desalinNative.tts&&__desalinNative.tts(" + q(id) + ",'novoice')");
            return;
        }
        tts.setLanguage(loc);
        tts.setSpeechRate(rate > 0 ? rate : 0.9f);
        Bundle p = new Bundle();
        p.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1f);
        if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, p, id) != TextToSpeech.SUCCESS)
            js("window.__desalinNative&&__desalinNative.tts&&__desalinNative.tts(" + q(id) + ",'fail')");
    }
}
