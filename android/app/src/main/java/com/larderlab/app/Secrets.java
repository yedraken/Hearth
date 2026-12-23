package com.larderlab.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

/** AI keys, encrypted with a key that can't leave this phone. The file is also left out of Google's backup. */
final class Secrets {
    private static final String ALIAS = "hearth_secrets";

    private static SharedPreferences file(Context c) {
        return c.getSharedPreferences("secrets", Context.MODE_PRIVATE);
    }

    private static SecretKey key() throws Exception {
        KeyStore ks = KeyStore.getInstance("AndroidKeyStore");
        ks.load(null);
        SecretKey k = (SecretKey) ks.getKey(ALIAS, null);
        if (k != null) return k;
        KeyGenerator g = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
        g.init(new KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
        return g.generateKey();
    }

    static boolean set(Context c, String name, String value) {
        if (value == null || value.isEmpty()) return file(c).edit().remove(name).commit();
        try {
            Cipher x = Cipher.getInstance("AES/GCM/NoPadding");
            x.init(Cipher.ENCRYPT_MODE, key());
            byte[] body = x.doFinal(value.getBytes(StandardCharsets.UTF_8));
            String out = Base64.encodeToString(x.getIV(), Base64.NO_WRAP) + ":" + Base64.encodeToString(body, Base64.NO_WRAP);
            return file(c).edit().putString(name, out).commit();
        } catch (Exception e) {
            return false;
        }
    }

    static String get(Context c, String name) {
        String s = file(c).getString(name, "");
        int cut = s.indexOf(':');
        if (cut < 1) return "";
        try {
            Cipher x = Cipher.getInstance("AES/GCM/NoPadding");
            x.init(Cipher.DECRYPT_MODE, key(), new GCMParameterSpec(128, Base64.decode(s.substring(0, cut), Base64.NO_WRAP)));
            return new String(x.doFinal(Base64.decode(s.substring(cut + 1), Base64.NO_WRAP)), StandardCharsets.UTF_8);
        } catch (Exception e) {
            return "";
        }
    }
}
