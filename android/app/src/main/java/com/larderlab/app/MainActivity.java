package com.larderlab.app;

import android.app.Activity;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.provider.MediaStore;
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
import java.util.Iterator;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private static final String HOST = "larderlab.local";
    private static final int PICK = 41;
    private WebView web;
    private ValueCallback<Uri[]> pending;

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
            String mime = name.endsWith(".md") ? "text/markdown" : "text/html";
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
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[16384];
            for (int n = in.read(b); n > 0 && o.size() < 8000000; n = in.read(b)) o.write(b, 0, n);
            return o.toByteArray();
        }

        @JavascriptInterface
        public void keepScreen(final boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setFitsSystemWindows(true);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (HOST.equals(u.getHost())) {
                    try {
                        return new WebResourceResponse("text/html", "utf-8", getAssets().open("index.html"));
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
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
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
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }
}
