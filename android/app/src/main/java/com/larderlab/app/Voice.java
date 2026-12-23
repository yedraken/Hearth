package com.larderlab.app;

import android.app.Activity;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import java.util.ArrayList;
import java.util.Locale;

/** Reads steps aloud and listens for short commands. It never listens while it's talking, or when the app is hidden. Main thread only. */
final class Voice implements RecognitionListener {
    interface Out {
        void send(String type, String text);
    }

    private final Activity app;
    private final Out out;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final Runnable again = this::start;
    private TextToSpeech tts;
    private boolean ttsReady, ttsBroken, talking, want, visible = true, live, plain;
    private String waiting;
    private SpeechRecognizer ear;
    private int fails;

    Voice(Activity app, Out out) {
        this.app = app;
        this.out = out;
    }

    void speak(String text) {
        hush();
        if (tts == null && !ttsBroken) {
            waiting = text;
            talking = true;
            tts = new TextToSpeech(app, status -> main.post(() -> {
                if (status != TextToSpeech.SUCCESS || tts == null) {
                    ttsBroken = true;
                    done("novoice");
                    return;
                }
                int ok = tts.setLanguage(Locale.UK);
                if (ok < 0) tts.setLanguage(Locale.ENGLISH);
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { main.post(() -> { if (talking) done("spoken"); }); }
                    @Override public void onError(String id) { main.post(() -> { if (talking) done("spoken"); }); }
                });
                ttsReady = true;
                if (waiting != null) say(waiting);
            }));
            return;
        }
        if (ttsBroken) {
            done("novoice");
            return;
        }
        if (ttsReady) say(text);
        else waiting = text;
    }

    private void say(String text) {
        waiting = null;
        talking = true;
        String s = text.length() > 3500 ? text.substring(0, 3500) : text;
        if (tts.speak(s, TextToSpeech.QUEUE_FLUSH, null, "h" + System.nanoTime()) != TextToSpeech.SUCCESS) done("novoice");
    }

    private void done(String type) {
        talking = false;
        waiting = null;
        out.send(type, "");
        later(200);
    }

    void quiet() {
        talking = false;
        waiting = null;
        if (tts != null && ttsReady) tts.stop();
        later(200);
    }

    void listen(boolean on) {
        want = on;
        fails = 0;
        if (on) {
            if (!SpeechRecognizer.isRecognitionAvailable(app)) {
                want = false;
                out.send("noears", "");
                return;
            }
            later(0);
        } else {
            hush();
            if (ear != null) {
                ear.destroy();
                ear = null;
            }
        }
    }

    void show(boolean v) {
        visible = v;
        if (v) later(300);
        else {
            hush();
            if (talking) quiet();
        }
    }

    void close() {
        want = false;
        main.removeCallbacksAndMessages(null);
        if (ear != null) ear.destroy();
        if (tts != null) tts.shutdown();
        ear = null;
        tts = null;
    }

    private void hush() {
        main.removeCallbacks(again);
        if (ear != null && live) ear.cancel();
        live = false;
    }

    private void later(long ms) {
        main.removeCallbacks(again);
        if (want) main.postDelayed(again, ms);
    }

    private void start() {
        if (!want || talking || !visible || live) return;
        try {
            if (ear == null) {
                boolean local = !plain && Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(app);
                ear = local ? SpeechRecognizer.createOnDeviceSpeechRecognizer(app) : SpeechRecognizer.createSpeechRecognizer(app);
                if (!local) plain = true;
                ear.setRecognitionListener(this);
            }
            Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_WEB_SEARCH);
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "en-GB");
            i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
            i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, app.getPackageName());
            live = true;
            ear.startListening(i);
        } catch (Exception e) {
            live = false;
            want = false;
            out.send("noears", "");
        }
    }

    @Override public void onReadyForSpeech(Bundle b) { out.send("listening", ""); }
    @Override public void onBeginningOfSpeech() { }
    @Override public void onRmsChanged(float v) { }
    @Override public void onBufferReceived(byte[] b) { }
    @Override public void onEndOfSpeech() { }
    @Override public void onPartialResults(Bundle b) { }
    @Override public void onEvent(int t, Bundle b) { }

    @Override
    public void onResults(Bundle b) {
        live = false;
        fails = 0;
        ArrayList<String> l = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        if (l != null && !l.isEmpty()) out.send("heard", String.join("\n", l));
        later(400);
    }

    @Override
    public void onError(int e) {
        live = false;
        if (!want) return;
        if (e == SpeechRecognizer.ERROR_NO_MATCH || e == SpeechRecognizer.ERROR_SPEECH_TIMEOUT) {
            later(300);
            return;
        }
        if (ear != null) {
            ear.destroy();
            ear = null;
        }
        if (e == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) {
            want = false;
            out.send("denied", "");
            return;
        }
        if (!plain) {
            plain = true;
            later(300);
            return;
        }
        if (++fails > 4) {
            want = false;
            out.send(e == SpeechRecognizer.ERROR_NETWORK || e == SpeechRecognizer.ERROR_NETWORK_TIMEOUT ? "offline" : "noears", "");
            return;
        }
        later(700L * fails);
    }
}
