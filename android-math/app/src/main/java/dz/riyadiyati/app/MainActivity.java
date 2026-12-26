package dz.riyadiyati.app;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.webkit.ValueCallback;
import android.graphics.Color;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.Locale;
import android.media.MediaPlayer;
import android.media.AudioAttributes;
import android.media.PlaybackParams;
import android.content.res.AssetFileDescriptor;

public class MainActivity extends Activity {
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private boolean ttsInit = false;
    private ValueCallback<Uri[]> fileCb;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Window w = getWindow();
        if (android.os.Build.VERSION.SDK_INT >= 21) w.setStatusBarColor(Color.parseColor("#FF7A45"));
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#FFF8EC"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try { startActivityForResult(Intent.createChooser(i, "اخْتَرْ مِلَفَّ الْمُحْتَوَى"), 42); }
                catch (Exception e) { fileCb = null; return false; }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "AndroidTTS");
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
        try {
            tts = new TextToSpeech(this, status -> {
                try {
                    if (status == TextToSpeech.SUCCESS) { ttsInit = true; onEngineReady(tts, true); }
                    else ui.postDelayed(this::tryOtherEngines, 800);
                } catch (Throwable t) { }
            });
        } catch (Throwable t) { tts = null; }
    }

    /* ---------- اختيار المحرك والصوت لكل لغة ---------- */
    private final android.os.Handler ui = new android.os.Handler(android.os.Looper.getMainLooper());
    private TextToSpeech arTts = null;          // المحرك الذي يدعم العربية (قد يكون نفسه tts)
    private final java.util.List<TextToSpeech> extra = new java.util.ArrayList<>();
    private static final String[] AR_TAGS = {"ar", "ar-SA", "ar-XA", "ar-EG", "ar-DZ", "ar-MA", "ar-AE", "ar-JO"};

    private static boolean ok(int r) { return r == TextToSpeech.LANG_AVAILABLE || r == TextToSpeech.LANG_COUNTRY_AVAILABLE || r == TextToSpeech.LANG_COUNTRY_VAR_AVAILABLE; }

    private Locale arabicLocale(TextToSpeech e) {
        try {
            for (String t : AR_TAGS) { Locale l = Locale.forLanguageTag(t); if (ok(e.isLanguageAvailable(l))) return l; }
            if (android.os.Build.VERSION.SDK_INT >= 21 && e.getVoices() != null)
                for (android.speech.tts.Voice v : e.getVoices())
                    if ("ar".equals(v.getLocale().getLanguage()) || "ara".equals(v.getLocale().getISO3Language())) return v.getLocale();
        } catch (Exception ex) { }
        return null;
    }

    private void onEngineReady(TextToSpeech e, boolean isDefault) {
        if (arTts == null && arabicLocale(e) != null) { arTts = e; ttsReady = true; }
        if (isDefault && arTts == null) ui.postDelayed(this::tryOtherEngines, 800);
    }

    private boolean triedOthers = false;
    private void tryOtherEngines() {
        if (triedOthers) return; triedOthers = true;
        try {
            java.util.List<TextToSpeech.EngineInfo> engines = tts != null ? tts.getEngines() : new java.util.ArrayList<>();
            String def = tts != null ? tts.getDefaultEngine() : "";
            java.util.List<String> names = new java.util.ArrayList<>();
            names.add("com.google.android.tts");
            for (TextToSpeech.EngineInfo i : engines) if (!names.contains(i.name)) names.add(i.name);
            for (String n : names) {
                if (n.equals(def)) continue;
                final TextToSpeech[] box = new TextToSpeech[1];
                try {
                    box[0] = new TextToSpeech(this, st -> { try { if (st == TextToSpeech.SUCCESS && box[0] != null) { ttsInit = true; onEngineReady(box[0], false); } } catch (Throwable t) { } }, n);
                    extra.add(box[0]); if ("com.google.android.tts".equals(n)) googleTts = box[0];
                } catch (Throwable t) { }
            }
        } catch (Throwable ex) { }
    }

    private TextToSpeech googleTts = null;
    private TextToSpeech engineFor(String lang) {
        try { return engineFor0(lang); } catch (Throwable t) { return tts; }
    }
    private TextToSpeech engineFor0(String lang) {
        if ("ar".equals(lang)) {
            if (arTts == null) {   // بعض المحركات لا تُعلِن عن العربية إلا بعد لحظات: نعيد البحث عند كل قراءة
                if (tts != null && arabicLocale(tts) != null) arTts = tts;
                else for (TextToSpeech x : extra) if (arabicLocale(x) != null) { arTts = x; break; }
                if (arTts != null) ttsReady = true;
            }
            return arTts;   // لا نقرأ النص العربي أبدًا بصوت فرنسي أو إنجليزي
        }
        // للفرنسية والإنجليزية: محرك Google أوّلًا (نطق أكاديمي fr-FR / en-GB) إن كانت اللغة مثبّتة فيه
        if (googleTts != null && ok(googleTts.isLanguageAvailable(localeFor(lang)))) return googleTts;
        if (tts != null && ok(tts.isLanguageAvailable(localeFor(lang)))) return tts;
        for (TextToSpeech e : extra) if (ok(e.isLanguageAvailable(localeFor(lang)))) return e;
        return tts;
    }
    private static Locale localeFor(String lang) {
        if (lang != null && lang.startsWith("fr")) return Locale.FRANCE;
        if (lang != null && lang.startsWith("en")) return Locale.UK;
        return new Locale("ar");
    }

    /* أفضل صوت: مثبَّت، لا يحتاج إنترنت إن أمكن، أعلى جودة */
    private android.speech.tts.Voice bestVoice(TextToSpeech e, String lang) {
        if (android.os.Build.VERSION.SDK_INT < 21) return null;
        try {
            java.util.Set<android.speech.tts.Voice> vs = e.getVoices(); if (vs == null) return null;
            android.speech.tts.Voice best = null; int bestScore = -1;
            for (android.speech.tts.Voice v : vs) {
                Locale l = v.getLocale(); String lg = l.getLanguage();
                if (!(lang.equals(lg) || ("ar".equals(lang) && "ara".equals(l.getISO3Language())))) continue;
                if (v.getFeatures() != null && v.getFeatures().contains("notInstalled")) continue;
                int sc = v.getQuality();
                if (!v.isNetworkConnectionRequired()) sc += 1000;
                String c = l.getCountry();
                if ("en".equals(lang) && "GB".equals(c)) sc += 300; else if ("en".equals(lang) && "US".equals(c)) sc += 200;
                if ("fr".equals(lang) && "FR".equals(c)) sc += 300;
                if (sc > bestScore) { bestScore = sc; best = v; }
            }
            return best;
        } catch (Exception ex) { return null; }
    }

    private void say(String t, String lang, float rate) {
        try { say0(t, lang, rate); } catch (Throwable ex) { }
    }
    private void say0(String t, String lang, float rate) {
        if (lang == null) lang = "ar";
        lang = lang.startsWith("fr") ? "fr" : lang.startsWith("en") ? "en" : "ar";
        TextToSpeech e = engineFor(lang);
        if (e == null) return;
        for (TextToSpeech o : extra) if (o != e) { try { o.stop(); } catch (Throwable x) { } }
        if (tts != null && tts != e) { try { tts.stop(); } catch (Throwable x) { } }
        // الطريقة المجرَّبة أولًا: تحديد اللغة (كما في الإصدار 4)، ثم الصوت إن فشلت
        Locale l = "ar".equals(lang) ? arabicLocale(e) : localeFor(lang);
        if (l == null) l = localeFor(lang);
        int r = TextToSpeech.ERROR; try { r = e.setLanguage(l); } catch (Throwable x) { }
        if ("ar".equals(lang) && !ok(r)) {
            android.speech.tts.Voice v = bestVoice(e, "ar");
            if (v == null) return;   // لا صوت عربي: الصمت أفضل من نطق العربية بلغة أخرى
            try { e.setVoice(v); r = TextToSpeech.LANG_AVAILABLE; } catch (Exception ex) { return; }
        }
        if (!ok(r) && !"ar".equals(lang)) r = e.setLanguage("fr".equals(lang) ? Locale.FRENCH : Locale.US);
        if (!ok(r)) { android.speech.tts.Voice v = bestVoice(e, lang); if (v != null) { try { e.setVoice(v); } catch (Exception ex) { } } }
        else if (!"ar".equals(lang)) {   // أوضح صوت فرنسي من فرنسا / إنجليزي من بريطانيا، دون إنترنت
            android.speech.tts.Voice v = bestVoice(e, lang);
            String want = "fr".equals(lang) ? "FR" : "GB";
            if (v != null && want.equals(v.getLocale().getCountry())) { try { e.setVoice(v); } catch (Throwable ex) { try { e.setLanguage(l); } catch (Throwable y) { } } }
        }
        try { e.setSpeechRate(rate > 0.2f && rate < 2f ? rate : 0.85f); e.setPitch(1.0f); } catch (Throwable x) { }
        int res = TextToSpeech.ERROR; try { res = e.speak(t, TextToSpeech.QUEUE_FLUSH, null, "u"); } catch (Throwable x) { }
        if (res == TextToSpeech.ERROR && !"ar".equals(lang)) { try { e.setLanguage(l); e.speak(t, TextToSpeech.QUEUE_FLUSH, null, "u"); } catch (Throwable x) { } }
    }

    private MediaPlayer clipPlayer;
    private int clipSeq = 0;
    private void stopClip() { try { if (clipPlayer != null) { clipPlayer.release(); clipPlayer = null; } } catch (Throwable t) { clipPlayer = null; } }
    /* Plays a recording bundled in the app (assets/snd/...) with the phone's media player. */
    private boolean playAsset0(String path, float rate, final int id) {
        stopClip();
        try {
            if (tts != null) tts.stop();
            for (TextToSpeech e : extra) try { e.stop(); } catch (Throwable t) { }
            AssetFileDescriptor fd = getAssets().openFd(path);
            MediaPlayer mp = new MediaPlayer();
            if (android.os.Build.VERSION.SDK_INT >= 21) mp.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
            mp.setDataSource(fd.getFileDescriptor(), fd.getStartOffset(), fd.getLength()); fd.close();
            mp.prepare();
            if (android.os.Build.VERSION.SDK_INT >= 23 && Math.abs(rate - 1f) > 0.02f) { try { PlaybackParams pp = new PlaybackParams(); pp.setSpeed(rate); pp.setPitch(1f); mp.setPlaybackParams(pp); } catch (Throwable t) { } }
            mp.setOnCompletionListener(m -> { if (m == clipPlayer) { stopClip(); final String js = "window.__clipDone&&window.__clipDone(" + id + ")"; web.post(() -> web.evaluateJavascript(js, null)); } });
            clipPlayer = mp; mp.start(); return true;
        } catch (Throwable t) { stopClip(); return false; }
    }

    class Bridge {
        @JavascriptInterface public boolean playAsset(String path, String rate, String id) {
            float r = 1f; int i = 0; try { r = Float.parseFloat(rate); i = Integer.parseInt(id); } catch (Throwable t) { }
            final float fr = Math.max(0.5f, Math.min(1.5f, r)); final int fi = i; final boolean[] ok = { false };
            final java.util.concurrent.CountDownLatch l = new java.util.concurrent.CountDownLatch(1);
            runOnUiThread(() -> { ok[0] = playAsset0(path, fr, fi); l.countDown(); });
            try { l.await(1500, java.util.concurrent.TimeUnit.MILLISECONDS); } catch (Throwable t) { }
            return ok[0];
        }
        @JavascriptInterface public void stopAsset() { runOnUiThread(() -> stopClip()); }
        @JavascriptInterface public void speak(String t) { say(t, "ar", 0.85f); }
        @JavascriptInterface public boolean available() { return ttsReady; }
        @JavascriptInterface public void speakLang(String t, String lang) { say(t, lang, "ar".equals(lang) ? 0.85f : 0.7f); }
        @JavascriptInterface public void speakRate(String t, String lang, String rate) {
            float r = 0.8f; try { r = Float.parseFloat(rate); } catch (Throwable e) { }
            say(t, lang, r);
        }
        @JavascriptInterface public String status() {
            try { return status0(); } catch (Throwable t) { return "{\"init\":" + ttsInit + ",\"ar\":" + (arTts != null) + ",\"fr\":true,\"en\":true,\"google\":false}"; }
        }
        private String status0() {
            try { engineFor("ar"); } catch (Throwable t) { }
            boolean fr = engineFor("fr") != null && ok(engineFor("fr").isLanguageAvailable(Locale.FRANCE));
            boolean en = engineFor("en") != null && ok(engineFor("en").isLanguageAvailable(Locale.UK));
            boolean google = false;
            try { getPackageManager().getPackageInfo("com.google.android.tts", 0); google = true; } catch (Exception ex) { }
            String eng = ""; try { eng = tts.getDefaultEngine(); for (TextToSpeech.EngineInfo i : tts.getEngines()) eng += "|" + i.name; } catch (Throwable t) { }
            return "{\"eng\":\"" + eng + "\",\"init\":" + ttsInit + ",\"ar\":" + (arTts != null) + ",\"fr\":" + fr + ",\"en\":" + en + ",\"google\":" + google + "}";
        }
        @JavascriptInterface public void openSettings() {
            runOnUiThread(() -> {
                try { startActivity(new Intent("com.android.settings.TTS_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
                catch (Exception e) { try { startActivity(new Intent(android.provider.Settings.ACTION_SETTINGS)); } catch (Exception e2) { } }
            });
        }
        @JavascriptInterface public void installVoices() {
            runOnUiThread(() -> {
                boolean google = false;
                try { getPackageManager().getPackageInfo("com.google.android.tts", 0); google = true; } catch (Exception ex) { }
                if (google) {
                    try { Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA); i.setPackage("com.google.android.tts"); startActivity(i); return; } catch (Exception e) { }
                }
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.google.android.tts"))); }
                catch (Exception e) { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=com.google.android.tts"))); } catch (Exception e2) { } }
            });
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        // بعد الرجوع من إعدادات النطق: أعِد البحث عن صوت عربي
        try { if (ttsInit && arTts == null && tts != null) { triedOthers = false; for (TextToSpeech e : extra) { try { e.shutdown(); } catch (Exception ex) { } } extra.clear(); onEngineReady(tts, true); } } catch (Throwable t) { }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == 42 && fileCb != null) {
            Uri[] r = null;
            if (res == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int n = data.getClipData().getItemCount(); r = new Uri[n];
                    for (int k = 0; k < n; k++) r[k] = data.getClipData().getItemAt(k).getUri();
                } else if (data.getData() != null) r = new Uri[]{ data.getData() };
            }
            fileCb.onReceiveValue(r); fileCb = null;
        } else super.onActivityResult(req, res, data);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.androidBack ? window.androidBack() : false", v -> {
            if (!"true".equals(v)) MainActivity.super.onBackPressed();
        });
    }

    @Override
    protected void onDestroy() {
        stopClip();
        if (tts != null) { tts.stop(); tts.shutdown(); }
        for (TextToSpeech e : extra) { try { e.shutdown(); } catch (Exception ex) { } }
        super.onDestroy();
    }
}
