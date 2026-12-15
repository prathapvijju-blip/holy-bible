package com.teluguholybible.app;

import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.RecognizerIntent;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Locale;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private ActivityResultLauncher<Intent> speechLauncher;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        speechLauncher = registerForActivityResult(
            new ActivityResultContracts.StartActivityForResult(),
            result -> {
                String text = "";
                if (result.getResultCode() == RESULT_OK && result.getData() != null) {
                    ArrayList<String> matches = result.getData().getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
                    if (matches != null && !matches.isEmpty()) {
                        text = matches.get(0);
                    }
                }
                final String finalText = text;
                runOnUiThread(() -> {
                    if (getBridge() != null && getBridge().getWebView() != null) {
                        if (finalText != null && !finalText.isEmpty()) {
                            String quoted = JSONObject.quote(finalText);
                            getBridge().getWebView().evaluateJavascript(
                                "window.onAndroidSpeechResult && window.onAndroidSpeechResult(" + quoted + ")",
                                null
                            );
                        } else {
                            getBridge().getWebView().evaluateJavascript(
                                "window.onAndroidSpeechCancel && window.onAndroidSpeechCancel()",
                                null
                            );
                        }
                    }
                });
            }
        );

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                ttsReady = true;
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override
                    public void onStart(String utteranceId) {}

                    @Override
                    public void onDone(String utteranceId) {
                        runOnUiThread(() -> {
                            if (getBridge() != null && getBridge().getWebView() != null) {
                                String safeId = utteranceId == null ? "" : utteranceId.replace("'", "");
                                getBridge().getWebView().evaluateJavascript(
                                    "window.onAndroidTTSEnd && window.onAndroidTTSEnd('" + safeId + "')",
                                    null
                                );
                            }
                        });
                    }

                    @Override
                    public void onError(String utteranceId) {
                        runOnUiThread(() -> {
                            if (getBridge() != null && getBridge().getWebView() != null) {
                                String safeId = utteranceId == null ? "" : utteranceId.replace("'", "");
                                getBridge().getWebView().evaluateJavascript(
                                    "window.onAndroidTTSError && window.onAndroidTTSError('" + safeId + "')",
                                    null
                                );
                            }
                        });
                    }
                });
            }
        });

        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().addJavascriptInterface(new AndroidTTSBridge(), "AndroidTTS");
            getBridge().getWebView().addJavascriptInterface(new AndroidSpeechBridge(), "AndroidSpeech");
            getBridge().getWebView().addJavascriptInterface(new AndroidShareBridge(), "AndroidShare");
        }

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() != null && getBridge().getWebView() != null) {
                    getBridge().getWebView().evaluateJavascript(
                        "(function(){ try { return typeof window.handleNativeBack === 'function' ? !!window.handleNativeBack() : false; } catch(e) { return false; } })()",
                        value -> {
                            if (!"true".equals(value)) {
                                finish();
                            }
                        }
                    );
                } else {
                    finish();
                }
            }
        });
    }

    @Override
    public void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        super.onDestroy();
    }

    private byte[] decodeDataUrl(String dataUrl) {
        if (dataUrl == null) return null;
        int commaIdx = dataUrl.indexOf(',');
        String b64 = commaIdx >= 0 ? dataUrl.substring(commaIdx + 1) : dataUrl;
        return Base64.decode(b64, Base64.DEFAULT);
    }

    public class AndroidShareBridge {
        @JavascriptInterface
        public boolean savePng(String dataUrl, String fileName) {
            try {
                byte[] bytes = decodeDataUrl(dataUrl);
                if (bytes == null || bytes.length == 0) return false;
                String safeName = (fileName != null && !fileName.isEmpty()) ? fileName : ("Telugu_Bible_" + System.currentTimeMillis() + ".png");

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Images.Media.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                    values.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Telugu Holy Bible");
                    Uri uri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) return false;
                    try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                        if (os == null) return false;
                        os.write(bytes);
                    }
                } else {
                    File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), "Telugu Holy Bible");
                    if (!dir.exists()) dir.mkdirs();
                    File out = new File(dir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(out)) {
                        fos.write(bytes);
                    }
                }
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean sharePng(String dataUrl, String captionText) {
            try {
                byte[] bytes = decodeDataUrl(dataUrl);
                if (bytes == null || bytes.length == 0) return false;
                File cacheDir = new File(getCacheDir(), "shared");
                if (!cacheDir.exists()) cacheDir.mkdirs();
                File outFile = new File(cacheDir, "telugu_bible_verse.png");
                try (FileOutputStream fos = new FileOutputStream(outFile)) {
                    fos.write(bytes);
                }
                Uri contentUri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", outFile);
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType("image/png");
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                if (captionText != null && !captionText.isEmpty()) {
                    shareIntent.putExtra(Intent.EXTRA_TEXT, captionText);
                }
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                runOnUiThread(() -> startActivity(Intent.createChooser(shareIntent, "Share Verse Card")));
                return true;
            } catch (Exception e) {
                return false;
            }
        }
    }

    public class AndroidSpeechBridge {
        @JavascriptInterface
        public void startVoiceSearch(String langTag, String prompt) {
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                    intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                    intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, langTag != null && !langTag.isEmpty() ? langTag : "te-IN");
                    intent.putExtra(RecognizerIntent.EXTRA_PROMPT, prompt != null ? prompt : "Speak now");
                    speechLauncher.launch(intent);
                } catch (Exception e) {
                    if (getBridge() != null && getBridge().getWebView() != null) {
                        getBridge().getWebView().evaluateJavascript(
                            "window.onAndroidSpeechCancel && window.onAndroidSpeechCancel(true)",
                            null
                        );
                    }
                }
            });
        }
    }

    public class AndroidTTSBridge {
        @JavascriptInterface
        public boolean isAvailable() {
            return ttsReady && tts != null;
        }

        @JavascriptInterface
        public void speak(String text, String langTag, float rate, String utteranceId) {
            if (!ttsReady || tts == null || text == null) return;
            Locale locale = Locale.forLanguageTag(langTag != null && !langTag.isEmpty() ? langTag : "te-IN");
            int res = tts.setLanguage(locale);
            if (res == TextToSpeech.LANG_MISSING_DATA || res == TextToSpeech.LANG_NOT_SUPPORTED) {
                tts.setLanguage(new Locale("te", "IN"));
            }
            tts.setSpeechRate(Math.max(0.25f, Math.min(2.0f, rate)));
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, utteranceId != null ? utteranceId : "v");
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) {
                tts.stop();
            }
        }
    }
}
