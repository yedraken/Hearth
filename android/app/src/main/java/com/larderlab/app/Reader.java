package com.larderlab.app;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.ImageDecoder;
import android.graphics.Rect;
import android.graphics.pdf.PdfRenderer;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.util.Base64;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import org.json.JSONArray;
import org.json.JSONObject;

/** Reads printed words in a photo, on the phone. Nothing is uploaded. */
final class Reader {
    interface Done {
        void with(String json);
    }

    private static TextRecognizer recognizer;

    static void read(byte[] jpeg, Done done) {
        try {
            Bitmap bmp = BitmapFactory.decodeByteArray(jpeg, 0, jpeg.length);
            if (bmp == null) {
                done.with("{}");
                return;
            }
            synchronized (Reader.class) {
                if (recognizer == null) recognizer = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
            }
            final int width = bmp.getWidth();
            recognizer.process(InputImage.fromBitmap(bmp, 0))
                    .addOnSuccessListener(t -> done.with(lines(t, width)))
                    .addOnFailureListener(e -> done.with("{}"));
        } catch (Throwable e) {
            done.with("{}");
        }
    }

    /** Each line with its box, so the page can put columns back in order. */
    private static String lines(Text text, int width) {
        try {
            JSONArray out = new JSONArray();
            for (Text.TextBlock b : text.getTextBlocks()) {
                for (Text.Line l : b.getLines()) {
                    Rect r = l.getBoundingBox();
                    if (r == null) continue;
                    out.put(new JSONObject().put("t", l.getText()).put("x", r.left).put("y", r.top).put("w", r.width()).put("h", r.height()));
                }
            }
            return new JSONObject().put("w", width).put("lines", out).toString();
        } catch (Exception e) {
            return "{}";
        }
    }

    /** The first pages of a PDF as pictures. */
    static String pages(Context c, byte[] pdf) {
        File f = new File(c.getCacheDir(), "import.pdf");
        try {
            try (FileOutputStream o = new FileOutputStream(f)) {
                o.write(pdf);
            }
            JSONArray out = new JSONArray();
            try (ParcelFileDescriptor d = ParcelFileDescriptor.open(f, ParcelFileDescriptor.MODE_READ_ONLY); PdfRenderer r = new PdfRenderer(d)) {
                for (int i = 0; i < Math.min(6, r.getPageCount()); i++) {
                    try (PdfRenderer.Page p = r.openPage(i)) {
                        int w = 1600, h = Math.min(3200, Math.max(1, w * p.getHeight() / Math.max(1, p.getWidth())));
                        Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                        b.eraseColor(Color.WHITE);
                        p.render(b, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                        out.put(Base64.encodeToString(jpeg(b), Base64.NO_WRAP));
                        b.recycle();
                    }
                }
            }
            return new JSONObject().put("pages", out).toString();
        } catch (Exception e) {
            return "{}";
        } finally {
            f.delete();
        }
    }

    /** A shared photo, the right way up and no bigger than it needs to be. */
    static byte[] photo(Context c, Uri uri) throws IOException {
        Bitmap b = ImageDecoder.decodeBitmap(ImageDecoder.createSource(c.getContentResolver(), uri), (d, info, s) -> {
            int w = info.getSize().getWidth(), h = info.getSize().getHeight(), big = Math.max(w, h);
            d.setAllocator(ImageDecoder.ALLOCATOR_SOFTWARE);
            if (big > 2200) d.setTargetSize(Math.max(1, w * 2200 / big), Math.max(1, h * 2200 / big));
        });
        return jpeg(b);
    }

    private static byte[] jpeg(Bitmap b) {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        b.compress(Bitmap.CompressFormat.JPEG, 88, o);
        return o.toByteArray();
    }
}
