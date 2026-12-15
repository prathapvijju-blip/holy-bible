package com.teluguholybible.app;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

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
}
