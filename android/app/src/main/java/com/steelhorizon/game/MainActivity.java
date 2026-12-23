package com.steelhorizon.game;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.BatteryManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Steel Horizon app shell.
 * The game itself is a web page. A copy ships inside the app (assets/game) so it always works offline.
 * On every launch the app checks GitHub for a newer version (version.json); if there is one it downloads
 * the files into private storage and switches to them — no reinstall needed.
 */
public class MainActivity extends Activity implements SensorEventListener {

    private static final String REMOTE = "https://raw.githubusercontent.com/thandercristal/steel-horizon/main/";

    private WebView web;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private volatile float gx = 0, gy = 0, gz = 9.81f;
    private SensorManager sensors;
    private boolean updateReady = false;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xFF0B141D);
        setContentView(web);
        hideBars();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient());
        web.addJavascriptInterface(new Bridge(), "Android");

        sensors = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
        loadBest();
        checkForUpdate();
    }

    // ---------- choose newest copy: downloaded update vs. built-in ----------
    private File gameDir() { return new File(getFilesDir(), "game"); }

    private int builtInVersion() {
        try (InputStream in = getAssets().open("game/version.json")) { return new JSONObject(read(in)).getInt("version"); }
        catch (Exception e) { return 0; }
    }

    private int downloadedVersion() {
        File f = new File(gameDir(), "version.json");
        if (!f.exists() || !new File(gameDir(), "index.html").exists()) return -1;
        try (InputStream in = new java.io.FileInputStream(f)) { return new JSONObject(read(in)).getInt("version"); }
        catch (Exception e) { return -1; }
    }

    private int currentVersion() { return Math.max(builtInVersion(), downloadedVersion()); }

    private void loadBest() {
        if (downloadedVersion() > builtInVersion()) web.loadUrl("file://" + new File(gameDir(), "index.html").getAbsolutePath());
        else web.loadUrl("file:///android_asset/game/index.html");
    }

    // ---------- updater ----------
    private void checkForUpdate() {
        new Thread(() -> {
            try {
                JSONObject remote = new JSONObject(new String(get(REMOTE + "version.json?t=" + System.currentTimeMillis()), StandardCharsets.UTF_8));
                int rv = remote.getInt("version");
                if (rv <= currentVersion()) return;
                File tmp = new File(getFilesDir(), "game_tmp");
                deleteAll(tmp); tmp.mkdirs();
                JSONArray files = remote.getJSONArray("files");
                for (int i = 0; i < files.length(); i++) {
                    String name = files.getString(i);
                    if (name.contains("..") || name.startsWith("/")) continue;
                    byte[] data = get(REMOTE + name + "?v=" + rv);
                    File out = new File(tmp, name);
                    out.getParentFile().mkdirs();
                    try (FileOutputStream fo = new FileOutputStream(out)) { fo.write(data); }
                }
                try (FileOutputStream fo = new FileOutputStream(new File(tmp, "version.json"))) { fo.write(remote.toString().getBytes(StandardCharsets.UTF_8)); }
                File dir = gameDir();
                deleteAll(dir);
                if (!tmp.renameTo(dir)) return;
                final String label = remote.optString("name", "v" + rv);
                ui.post(() -> {
                    updateReady = true;
                    // reload right away if the player is on the main menu, otherwise when they go back to it
                    web.evaluateJavascript("(function(){window.__updateReady=true; var g=window.__game; if(!g||!g.mode){return 'menu';} g.ui.message('Update " + label + " ready — it loads when you return to the menu',4); return 'game';})()",
                            r -> { if (r != null && r.contains("menu")) reloadGame(); });
                });
            } catch (Exception ignored) { /* offline or GitHub unreachable: keep current version */ }
        }).start();
    }

    private void reloadGame() { updateReady = false; loadBest(); }

    private static byte[] get(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(8000); c.setReadTimeout(20000); c.setUseCaches(false);
        c.setRequestProperty("Cache-Control", "no-cache");
        if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
        try (InputStream in = c.getInputStream()) {
            ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] buf = new byte[16384]; int n;
            while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
            return bo.toByteArray();
        }
    }

    private static String read(InputStream in) throws Exception {
        ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] buf = new byte[4096]; int n;
        while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
        return bo.toString("UTF-8");
    }

    private static void deleteAll(File f) {
        if (!f.exists()) return;
        File[] kids = f.listFiles(); if (kids != null) for (File k : kids) deleteAll(k);
        f.delete();
    }

    // ---------- bridge for the game ----------
    class Bridge {
        @JavascriptInterface public String gravity() { return gx + "," + gy + "," + gz; }
        @JavascriptInterface public void vibrate(int ms) {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (v != null) v.vibrate(VibrationEffect.createOneShot(Math.max(5, Math.min(ms, 400)), VibrationEffect.DEFAULT_AMPLITUDE));
        }
        @JavascriptInterface public void reload() { ui.post(MainActivity.this::reloadGame); }
        @JavascriptInterface public int shellVersion() { return 2; }
        /** For the power test: "current,millivolts,tenths of a degree,plugged in,screen hz". */
        @SuppressWarnings("deprecation")
        @JavascriptInterface public String power() {
            BatteryManager bm = (BatteryManager) getSystemService(Context.BATTERY_SERVICE);
            int now = bm == null ? 0 : bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CURRENT_NOW);
            if (now == Integer.MIN_VALUE) now = 0;
            Intent i = registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
            int mv = i == null ? 0 : i.getIntExtra(BatteryManager.EXTRA_VOLTAGE, 0), t = i == null ? 0 : i.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, 0), plug = i == null ? 0 : i.getIntExtra(BatteryManager.EXTRA_PLUGGED, 0);
            return now + "," + mv + "," + t + "," + (plug != 0 ? 1 : 0) + "," + getWindowManager().getDefaultDisplay().getRefreshRate();
        }
        /** How often the screen should refresh. 0: let the phone choose. */
        @JavascriptInterface public void hz(int n) { ui.post(() -> { WindowManager.LayoutParams p = getWindow().getAttributes(); p.preferredRefreshRate = n; getWindow().setAttributes(p); }); }
    }

    @Override public void onSensorChanged(SensorEvent e) { gx = e.values[0]; gy = e.values[1]; gz = e.values[2]; }
    @Override public void onAccuracyChanged(Sensor s, int a) { }

    // ---------- lifecycle ----------
    @Override protected void onResume() {
        super.onResume(); web.onResume(); hideBars();
        Sensor g = sensors.getDefaultSensor(Sensor.TYPE_GRAVITY);
        if (g == null) g = sensors.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
        if (g != null) sensors.registerListener(this, g, SensorManager.SENSOR_DELAY_GAME);
    }
    @Override protected void onPause() { super.onPause(); web.onPause(); sensors.unregisterListener(this); }
    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        web.evaluateJavascript("(window.onAndroidBack && window.onAndroidBack()) ? 'y' : 'n'", r -> {
            if (r == null || !r.contains("y")) moveTaskToBack(true);
        });
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }
}
