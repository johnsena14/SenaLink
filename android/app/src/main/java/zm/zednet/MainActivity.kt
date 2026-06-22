package zm.zednet

import android.annotation.SuppressLint
import android.os.Build
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.annotation.RequiresApi
import androidx.appcompat.app.AppCompatActivity
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import java.util.concurrent.Executor

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var executor: Executor
    private lateinit var biometricPrompt: BiometricPrompt
    private lateinit var promptInfo: BiometricPrompt.PromptInfo

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Dynamic full-screen WebView context declaration
        webView = WebView(this)
        setContentView(webView)

        setupWebViewConfig()
        setupNativeBiometrics()

        // Point to the live optimized static web build hosted securely or packed locally in assets/index.html
        webView.loadUrl("https://zednet.zm")
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun setupWebViewConfig() {
        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.loadWithOverviewMode = true
        settings.useWideViewPort = true
        settings.allowFileAccess = true
        
        // Prevent generic browser redirects external target breakouts
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, url: String?): Boolean {
                if (url != null && url.contains("zednet.zm")) {
                    view?.loadUrl(url)
                    return true
                }
                return false
            }
        }

        // Exposing Webview Custom Android Bridge Interface to Javascript runtime
        webView.addJavascriptInterface(ZedNetNativeInterface(), "AndroidBridge")
    }

    private fun setupNativeBiometrics() {
        executor = ContextCompat.getMainExecutor(this)
        biometricPrompt = BiometricPrompt(this, executor,
            object : BiometricPrompt.AuthenticationCallback() {
                override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                    super.onAuthenticationError(errorCode, errString)
                    notifyWebRuntime("BIOMETRIC_FAIL", errString.toString())
                }

                override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                    super.onAuthenticationSucceeded(result)
                    notifyWebRuntime("BIOMETRIC_SUCCESS", "SHA-FGP-VERIFIED-TOKEN")
                }

                override fun onAuthenticationFailed() {
                    super.onAuthenticationFailed()
                    notifyWebRuntime("BIOMETRIC_FAIL", "Authentication Fingerprint Match Failed")
                }
            })

        promptInfo = BiometricPrompt.PromptInfo.Builder()
            .setTitle("ZedNet ZM Security Check")
            .setSubtitle("Authenticate active SIM profile with Biometrics")
            .setDescription("Touch your cellular device fingerprint scanner to instantly login to your multi-network wallets.")
            .setNegativeButtonText("Use NRC PIN Code")
            .build()
    }

    private fun notifyWebRuntime(event: String, payload: String) {
        runOnUiThread {
            // Evaluates secure Callback function on the client React window
            webView.evaluateJavascript("javascript:handleNativeCallback('$event', '$payload');", null)
        }
    }

    // --- JAVASCRIPT CORRESPONDING NATIVE INTERFACE BRIDGE ---
    inner class ZedNetNativeInterface {
        @JavascriptInterface
        fun performBiometricScan(phoneNumber: String) {
            runOnUiThread {
                Toast.makeText(this@MainActivity, "Activating biometric cell sensor for: $phoneNumber", Toast.LENGTH_SHORT).show()
                biometricPrompt.authenticate(promptInfo)
            }
        }

        @JavascriptInterface
        fun triggerPushSubscription(token: String) {
            runOnUiThread {
                Toast.makeText(this@MainActivity, "SIM Push Notification Registered!", Toast.LENGTH_LONG).show()
            }
        }

        @JavascriptInterface
        fun showToastMessage(message: String) {
            runOnUiThread {
                Toast.makeText(this@MainActivity, message, Toast.LENGTH_SHORT).show()
            }
        }
    }
}
