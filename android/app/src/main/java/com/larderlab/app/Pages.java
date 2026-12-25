package com.larderlab.app;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.URL;

/** Opens one web page, so a recipe can be read from a link. No cookies, no keys, and public https addresses only. */
final class Pages {
    private static final int BIGGEST = 8000000;
    int status = 0;
    String address = "";
    String type = "";
    byte[] body = new byte[0];

    static Pages open(String link, String agent) {
        Pages p = new Pages();
        p.address = link;
        try {
            URL url = new URL(link);
            for (int hop = 0; hop < 8; hop++) {
                if ("http".equals(url.getProtocol())) url = new URL("https", url.getHost(), url.getFile());
                if (!"https".equals(url.getProtocol()) || !isPublic(url.getHost())) return p;
                HttpURLConnection c = (HttpURLConnection) url.openConnection();
                try {
                    c.setInstanceFollowRedirects(false);
                    c.setConnectTimeout(15000);
                    c.setReadTimeout(20000);
                    if (agent != null) c.setRequestProperty("User-Agent", agent);
                    c.setRequestProperty("Accept", "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8");
                    c.setRequestProperty("Accept-Language", "en-GB,en;q=0.9");
                    int code = c.getResponseCode();
                    String next = c.getHeaderField("Location");
                    if (code >= 300 && code < 400 && next != null) {
                        url = new URL(url, next);
                        continue;
                    }
                    p.address = url.toString();
                    p.type = c.getContentType() == null ? "" : c.getContentType();
                    if (code == 200) {
                        try (InputStream in = c.getInputStream()) {
                            p.body = read(in);
                        }
                    }
                    p.status = code;
                    return p;
                } finally {
                    c.disconnect();
                }
            }
        } catch (Exception e) {
            p.status = 0;
        }
        return p;
    }

    /** Routers, printers and this phone aren't web pages. */
    private static boolean isPublic(String host) throws IOException {
        if (host == null || host.isEmpty() || host.endsWith(".local")) return false;
        InetAddress[] all = InetAddress.getAllByName(host);
        for (InetAddress a : all) {
            byte[] b = a.getAddress();
            boolean own = b.length == 16 && (b[0] & 0xfe) == 0xfc;
            boolean carrier = b.length == 4 && (b[0] & 0xff) == 100 && (b[1] & 0xc0) == 64;
            if (own || carrier || a.isLoopbackAddress() || a.isAnyLocalAddress() || a.isLinkLocalAddress() || a.isSiteLocalAddress() || a.isMulticastAddress()) return false;
        }
        return all.length > 0;
    }

    private static byte[] read(InputStream in) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[16384];
        for (int n = in.read(b); n > 0 && o.size() < BIGGEST; n = in.read(b)) o.write(b, 0, n);
        return o.toByteArray();
    }
}
