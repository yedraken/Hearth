package com.larderlab.app;

import android.Manifest;
import android.app.Activity;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentUris;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Iterator;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private static final String HOST = "larderlab.local";
    private static final int PICK = 41;
    private static final int CAMERA = 42;
    private static final int ASK_MIC = 51;
    private static final int ASK_NOTIFY = 52;
    private WebView web;
    private Voice voice;
    private ValueCallback<Uri[]> pending;
    private Uri shot;
    private String agent;
    private String incoming = "";

    private void toPage(String type, String text) {
        if (web != null) web.evaluateJavascript("window.__voice&&window.__voice(" + JSONObject.quote(type) + "," + JSONObject.quote(text) + ")", null);
    }

    private boolean has(String permission) {
        return checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED;
    }

    public class Bridge {
        @JavascriptInterface
        public boolean save(String name, String data) {
            return write(name, data) != null;
        }

        @JavascriptInterface
        public boolean share(String name, String title, String data) {
            Uri uri = write(name, data);
            if (uri == null) return false;
            Intent send = new Intent(Intent.ACTION_SEND);
            send.setType("text/html");
            send.putExtra(Intent.EXTRA_STREAM, uri);
            send.putExtra(Intent.EXTRA_SUBJECT, title);
            send.setClipData(ClipData.newRawUri(title, uri));
            send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            runOnUiThread(() -> startActivity(Intent.createChooser(send, title)));
            return true;
        }

        private Uri write(String name, String data) {
            String mime = name.endsWith(".md") ? "text/markdown" : name.endsWith(".json") ? "application/json" : "text/html";
            ContentValues v = new ContentValues();
            v.put(MediaStore.Downloads.DISPLAY_NAME, name);
            v.put(MediaStore.Downloads.MIME_TYPE, mime);
            ContentResolver cr = getContentResolver();
            Uri uri = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
            if (uri == null) return null;
            try (OutputStream o = cr.openOutputStream(uri)) {
                if (o == null) return null;
                o.write(data.getBytes(StandardCharsets.UTF_8));
                return uri;
            } catch (IOException e) {
                return null;
            }
        }

        /** Calls an AI provider with the person's own key. HTTPS only, and no redirects, so a key can't be passed on. */
        @JavascriptInterface
        public void http(final String id, final String method, final String url, final String headers, final String body) {
            new Thread(() -> {
                int status = 0;
                byte[] reply = new byte[0];
                HttpURLConnection c = null;
                try {
                    if (!url.startsWith("https://")) throw new IOException("https only");
                    c = (HttpURLConnection) new URL(url).openConnection();
                    c.setInstanceFollowRedirects(false);
                    c.setConnectTimeout(20000);
                    c.setReadTimeout(150000);
                    c.setRequestMethod(method);
                    JSONObject h = new JSONObject(headers);
                    for (Iterator<String> k = h.keys(); k.hasNext(); ) {
                        String name = k.next();
                        c.setRequestProperty(name, h.getString(name));
                    }
                    if (!body.isEmpty()) {
                        c.setDoOutput(true);
                        try (OutputStream o = c.getOutputStream()) {
                            o.write(body.getBytes(StandardCharsets.UTF_8));
                        }
                    }
                    status = c.getResponseCode();
                    try (InputStream in = status >= 400 ? c.getErrorStream() : c.getInputStream()) {
                        if (in != null) reply = readAll(in);
                    }
                } catch (Exception e) {
                    if (reply.length == 0) status = 0;
                } finally {
                    if (c != null) c.disconnect();
                }
                final String js = "window.__http(" + JSONObject.quote(id) + "," + status + ",'" + Base64.encodeToString(reply, Base64.NO_WRAP) + "')";
                runOnUiThread(() -> web.evaluateJavascript(js, null));
            }).start();
        }

        private byte[] readAll(InputStream in) throws IOException {
            return drain(in, 8000000);
        }

        /** Opens a web page for the importer. See Pages. */
        @JavascriptInterface
        public void page(final String id, final String link) {
            new Thread(() -> {
                Pages p = Pages.open(link, agent);
                final String js = "window.__page(" + JSONObject.quote(id) + "," + p.status + "," + JSONObject.quote(p.address) + "," + JSONObject.quote(p.type) + ",'" + Base64.encodeToString(p.body, Base64.NO_WRAP) + "')";
                runOnUiThread(() -> web.evaluateJavascript(js, null));
            }).start();
        }

        /** Reads the printed words in a photo, on the phone. */
        @JavascriptInterface
        public void readPhoto(final String id, final String data) {
            new Thread(() -> Reader.read(Base64.decode(data, Base64.DEFAULT), json -> photoDone(id, json))).start();
        }

        @JavascriptInterface
        public void pdfPages(final String id, final String data) {
            new Thread(() -> photoDone(id, Reader.pages(MainActivity.this, Base64.decode(data, Base64.DEFAULT)))).start();
        }

        private void photoDone(String id, String json) {
            final String js = "window.__photo(" + JSONObject.quote(id) + "," + JSONObject.quote(json) + ")";
            runOnUiThread(() -> web.evaluateJavascript(js, null));
        }

        /** What was shared to Hearth from another app, once. */
        @JavascriptInterface
        public String shared() {
            synchronized (MainActivity.this) {
                String s = incoming;
                incoming = "";
                return s;
            }
        }

        /** Keeps one file in Downloads up to date. The new copy is finished before the old one goes. */
        @JavascriptInterface
        public boolean autosave(String name, String data) {
            ContentResolver cr = getContentResolver();
            ContentValues v = new ContentValues();
            v.put(MediaStore.Downloads.DISPLAY_NAME, "new-" + name);
            v.put(MediaStore.Downloads.MIME_TYPE, "application/json");
            v.put(MediaStore.Downloads.IS_PENDING, 1);
            Uri fresh = null;
            try {
                fresh = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (fresh == null) return false;
                try (OutputStream o = cr.openOutputStream(fresh)) {
                    if (o == null) throw new IOException("no file");
                    o.write(data.getBytes(StandardCharsets.UTF_8));
                }
                try (Cursor q = cr.query(MediaStore.Downloads.EXTERNAL_CONTENT_URI, new String[]{MediaStore.Downloads._ID}, MediaStore.Downloads.DISPLAY_NAME + "=?", new String[]{name}, null)) {
                    while (q != null && q.moveToNext()) cr.delete(ContentUris.withAppendedId(MediaStore.Downloads.EXTERNAL_CONTENT_URI, q.getLong(0)), null, null);
                }
                ContentValues done = new ContentValues();
                done.put(MediaStore.Downloads.DISPLAY_NAME, name);
                done.put(MediaStore.Downloads.IS_PENDING, 0);
                cr.update(fresh, done, null, null);
                return true;
            } catch (Exception e) {
                if (fresh != null) try {
                    cr.delete(fresh, null, null);
                } catch (Exception ignored) {
                }
                return false;
            }
        }

        /** Timers. end is in milliseconds since 1970. */
        @JavascriptInterface
        public void timerSet(String id, String label, double end) {
            Timers.set(MainActivity.this, id, label, (long) end);
            if (Build.VERSION.SDK_INT >= 33 && !has(Manifest.permission.POST_NOTIFICATIONS)) {
                runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, ASK_NOTIFY));
            }
        }

        @JavascriptInterface
        public void timerCancel(String id) {
            Timers.cancel(MainActivity.this, id);
        }

        /** False when notifications are off, so the page knows to make the noise itself. */
        @JavascriptInterface
        public boolean timerRings() {
            return Timers.canNotify(MainActivity.this);
        }

        @JavascriptInterface
        public String timersStopped() {
            return Timers.takeStopped(MainActivity.this);
        }

        @JavascriptInterface
        public boolean secretSet(String name, String value) {
            return Secrets.set(MainActivity.this, name, value);
        }

        @JavascriptInterface
        public String secretGet(String name) {
            return Secrets.get(MainActivity.this, name);
        }

        @JavascriptInterface
        public void speak(String text) {
            runOnUiThread(() -> voice.speak(text));
        }

        @JavascriptInterface
        public void quiet() {
            runOnUiThread(() -> voice.quiet());
        }

        @JavascriptInterface
        public void listen(boolean on) {
            runOnUiThread(() -> {
                if (on && !has(Manifest.permission.RECORD_AUDIO)) requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, ASK_MIC);
                else voice.listen(on);
            });
        }

        @JavascriptInterface
        public void keepScreen(final boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }
    }

    private static byte[] drain(InputStream in, int most) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[16384];
        for (int n = in.read(b); n > 0 && o.size() < most; n = in.read(b)) o.write(b, 0, n);
        return o.toByteArray();
    }

    /** Something sent here with Share, or by picking Hearth after selecting some text. */
    private void take(Intent i) {
        final String action = i == null ? null : i.getAction();
        if (action == null) return;
        final boolean many = Intent.ACTION_SEND_MULTIPLE.equals(action), words = Intent.ACTION_PROCESS_TEXT.equals(action);
        if (!many && !words && !Intent.ACTION_SEND.equals(action)) return;
        final CharSequence said = i.getCharSequenceExtra(words ? Intent.EXTRA_PROCESS_TEXT : Intent.EXTRA_TEXT);
        final String type = i.getType() == null ? "" : i.getType();
        final ArrayList<Uri> files = new ArrayList<>();
        if (many) {
            ArrayList<Uri> l = i.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
            if (l != null) files.addAll(l);
        } else if (!words && (said == null || !type.startsWith("text/"))) {
            Uri u = i.getParcelableExtra(Intent.EXTRA_STREAM);
            if (u != null) files.add(u);
        }
        setIntent(new Intent(this, MainActivity.class));
        new Thread(() -> {
            try {
                JSONObject out = new JSONObject().put("text", said == null ? "" : said.toString());
                JSONArray list = new JSONArray();
                for (Uri u : files.subList(0, Math.min(6, files.size()))) {
                    // Only files another app has handed over, never one of our own
                    if (!ContentResolver.SCHEME_CONTENT.equals(u.getScheme())) continue;
                    String kind = getContentResolver().getType(u), name = "shared";
                    try (Cursor q = getContentResolver().query(u, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
                        if (q != null && q.moveToFirst() && q.getString(0) != null) name = q.getString(0);
                    } catch (Exception ignored) {
                    }
                    byte[] data;
                    if ((kind == null ? type : kind).startsWith("image/")) {
                        data = Reader.photo(this, u);
                        kind = "image/jpeg";
                    } else try (InputStream in = getContentResolver().openInputStream(u)) {
                        data = in == null ? new byte[0] : drain(in, 40000000);
                    }
                    list.put(new JSONObject().put("name", name).put("type", kind == null ? "" : kind).put("data", Base64.encodeToString(data, Base64.NO_WRAP)));
                }
                synchronized (this) {
                    incoming = out.put("files", list).toString();
                }
                runOnUiThread(() -> web.evaluateJavascript("window.__shared&&window.__shared()", null));
            } catch (Exception | OutOfMemoryError ignored) {
            }
        }).start();
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        take(i);
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        voice = new Voice(this, this::toPage);
        web.setFitsSystemWindows(true);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        agent = s.getUserAgentString();
        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (HOST.equals(u.getHost())) {
                    String p = u.getPath();
                    if (p == null || p.isEmpty() || "/".equals(p)) p = "index.html";
                    else if (p.startsWith("/")) p = p.substring(1);
                    if (p.contains("..")) return null;
                    String mime = p.endsWith(".json") ? "application/json"
                            : p.endsWith(".svg") ? "image/svg+xml"
                            : p.endsWith(".js") ? "application/javascript"
                            : p.endsWith(".css") ? "text/css"
                            : "text/html";
                    try {
                        return new WebResourceResponse(mime, "utf-8", getAssets().open(p));
                    } catch (IOException e) {
                        return null;
                    }
                }
                return null;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (Exception ignored) {
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (pending != null) pending.onReceiveValue(null);
                pending = callback;
                if (params.isCaptureEnabled() && camera()) return true;
                try {
                    startActivityForResult(params.createIntent(), PICK);
                } catch (Exception e) {
                    pending = null;
                    return false;
                }
                return true;
            }
        });
        if (state != null) web.restoreState(state);
        else web.loadUrl("https://" + HOST + "/index.html");
        if (state == null) take(getIntent());
    }

    /** Opens the camera app. The photo is kept in the gallery too, under Pictures/Hearth. */
    private boolean camera() {
        try {
            ContentValues v = new ContentValues();
            v.put(MediaStore.Images.Media.DISPLAY_NAME, "Hearth " + System.currentTimeMillis() + ".jpg");
            v.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
            v.put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Hearth");
            shot = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            if (shot == null) return false;
            Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, shot);
            i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivityForResult(i, CAMERA);
            return true;
        } catch (Exception e) {
            drop();
            return false;
        }
    }

    private void drop() {
        if (shot != null) try {
            getContentResolver().delete(shot, null, null);
        } catch (Exception ignored) {
        }
        shot = null;
    }

    @Override
    public void onRequestPermissionsResult(int request, String[] names, int[] results) {
        super.onRequestPermissionsResult(request, names, results);
        boolean yes = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
        if (request == ASK_NOTIFY && yes) toPage("notify", "");
        if (request != ASK_MIC) return;
        if (yes) voice.listen(true);
        else toPage("denied", "");
    }

    @Override
    protected void onPause() {
        super.onPause();
        voice.show(false);
    }

    @Override
    protected void onResume() {
        super.onResume();
        voice.show(true);
    }

    @Override
    protected void onDestroy() {
        voice.close();
        super.onDestroy();
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == CAMERA) {
            boolean ok = result == RESULT_OK && shot != null;
            if (pending != null) pending.onReceiveValue(ok ? new Uri[]{shot} : null);
            pending = null;
            if (!ok) drop();
            shot = null;
        }
        if (request == PICK && pending != null) {
            pending.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            pending = null;
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        // Close a sheet or cook mode first. Then go back a page, and only then leave the app.
        web.evaluateJavascript("!!(window.__back&&window.__back())", used -> {
            if ("true".equals(used)) return;
            if (web.canGoBack()) web.goBack();
            else MainActivity.super.onBackPressed();
        });
    }
}
