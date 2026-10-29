package com.deviceatlas.mobile

import android.app.Activity
import android.app.ActivityManager
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.graphics.Color
import android.net.Uri
import android.os.BatteryManager
import android.os.Build
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.webkit.WebViewAssetLoader
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.time.Instant
import kotlin.math.round

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private val sources = setOf("support.apple.com", "support.google.com", "support.microsoft.com", "learn.microsoft.com")
    private val home = "https://appassets.androidplatform.net/assets/index.html"
    private val historyLock = Any()
    private val historyPreferences by lazy { getSharedPreferences("deviceatlas_history", Context.MODE_PRIVATE) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.rgb(21, 32, 32)
        window.navigationBarColor = Color.rgb(17, 25, 26)
        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        webView = WebView(this)
        webView.settings.apply {
            javaScriptEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            domStorageEnabled = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            setSupportMultipleWindows(false)
        }
        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView?, request: WebResourceRequest?): WebResourceResponse? {
                val uri = request?.url
                if (uri?.scheme == "https" && uri.host == "appassets.androidplatform.net" && uri.path?.startsWith("/assets/") == true) {
                    return loader.shouldInterceptRequest(uri) ?: blocked()
                }
                return blocked()
            }
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return true
                if (uri.scheme == "https" && uri.host == "appassets.androidplatform.net" && uri.path == "/assets/index.html") return false
                if (request.isForMainFrame && request.hasGesture() && uri.scheme == "https" && sources.contains(uri.host)) {
                    runCatching { startActivity(Intent(Intent.ACTION_VIEW, uri)) }
                }
                return true
            }
        }
        webView.addJavascriptInterface(AtlasBridge(), "AtlasNative")
        setContentView(webView)
        webView.loadUrl(home)
    }

    private fun blocked() = WebResourceResponse("text/plain", "UTF-8", 403, "Forbidden", mapOf("Cache-Control" to "no-store"), ByteArrayInputStream(ByteArray(0)))
    private fun gib(value: Long): Double? = if (value > 0) round(value.toDouble() / 1073741824.0 * 100) / 100 else null

    private fun metric(label: String, value: Any?, unit: String, source: String, note: String = "") = JSONObject().apply {
        put("label", label); put("value", value ?: JSONObject.NULL); put("unit", unit); put("source", source); put("note", note)
    }

    private fun deviceSnapshot(): JSONObject {
        val battery = runCatching { registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED)) }.getOrNull()
        val level = battery?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1
        val scale = battery?.getIntExtra(BatteryManager.EXTRA_SCALE, -1) ?: -1
        val charge = if (level >= 0 && scale > 0 && level <= scale) round(level.toDouble() * 1000 / scale) / 10 else null
        val status = when (battery?.getIntExtra(BatteryManager.EXTRA_STATUS, -1)) {
            BatteryManager.BATTERY_STATUS_CHARGING -> "En charge"
            BatteryManager.BATTERY_STATUS_DISCHARGING -> "Sur batterie"
            BatteryManager.BATTERY_STATUS_FULL -> "Chargée"
            BatteryManager.BATTERY_STATUS_NOT_CHARGING -> "Ne charge pas"
            else -> null
        }
        val health = when (battery?.getIntExtra(BatteryManager.EXTRA_HEALTH, -1)) {
            BatteryManager.BATTERY_HEALTH_GOOD -> "Bon état déclaré"
            BatteryManager.BATTERY_HEALTH_OVERHEAT -> "Surchauffe signalée"
            BatteryManager.BATTERY_HEALTH_DEAD -> "Batterie défaillante signalée"
            BatteryManager.BATTERY_HEALTH_OVER_VOLTAGE -> "Surtension signalée"
            BatteryManager.BATTERY_HEALTH_UNSPECIFIED_FAILURE -> "Défaillance signalée"
            BatteryManager.BATTERY_HEALTH_COLD -> "Batterie trop froide signalée"
            else -> null
        }
        val tempRaw = battery?.takeIf { it.hasExtra(BatteryManager.EXTRA_TEMPERATURE) }?.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, Int.MIN_VALUE)
        val temperature = if (tempRaw != null && tempRaw in -400..1200) tempRaw / 10.0 else null
        val cycles = if (Build.VERSION.SDK_INT >= 34 && battery?.hasExtra(BatteryManager.EXTRA_CYCLE_COUNT) == true) {
            battery.getIntExtra(BatteryManager.EXTRA_CYCLE_COUNT, -1).takeIf { it in 0..999999 }
        } else null
        val memory = runCatching {
            val manager = getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
            ActivityManager.MemoryInfo().also { manager.getMemoryInfo(it) }
        }.getOrNull()
        val appDir = filesDir
        val isTablet = resources.configuration.smallestScreenWidthDp >= 600
        val metrics = JSONArray()
        metrics.put(metric("Fabricant", Build.MANUFACTURER?.takeIf { it.isNotBlank() }, "", "Android Build"))
        metrics.put(metric("Modèle déclaré", Build.MODEL?.takeIf { it.isNotBlank() }, "", "Android Build"))
        metrics.put(metric("Système", "Android ${Build.VERSION.RELEASE} (API ${Build.VERSION.SDK_INT})", "", "Android Build"))
        metrics.put(metric("Type d'appareil", if (isTablet) "Tablette Android" else "Téléphone Android", "", "Configuration d'écran Android", "Classification indicative selon la largeur de l'écran; elle peut varier sur un appareil pliable."))
        metrics.put(metric("Charge actuelle de la batterie", charge, "%", "Android BatteryManager", "Ce pourcentage est le niveau de charge, pas la capacité maximale ni l'usure."))
        metrics.put(metric("État de charge", status, "", "Android BatteryManager"))
        metrics.put(metric("État déclaré par Android", health, "", "Android BatteryManager", "Cet état n'est pas un pourcentage de santé et ne garantit pas l'absence de défaut."))
        metrics.put(metric("Température batterie", temperature, "°C", "Android BatteryManager", "Valeur ponctuelle déclarée par le système, différente de la température CPU."))
        metrics.put(metric("Mémoire physique visible", memory?.totalMem?.let(::gib), "Gio", "Android ActivityManager", "La lecture ne teste pas les cellules de mémoire."))
        metrics.put(metric("Mémoire actuellement disponible", memory?.availMem?.let(::gib), "Gio", "Android ActivityManager"))
        metrics.put(metric("Volume contenant l'application", gib(appDir.totalSpace), "Gio", "Système de fichiers Android", "Volume système associé à l'application; ce n'est pas nécessairement la capacité commerciale totale."))
        metrics.put(metric("Espace disponible à l'application", gib(appDir.usableSpace), "Gio", "Système de fichiers Android", "La valeur peut dépendre des quotas et changer avec le temps."))
        metrics.put(metric("Cycles de batterie", cycles, "cycles", "Android BatteryManager · API 34+", "Disponible seulement si le système et le matériel fournissent le compteur; ne prédit pas une date de panne."))
        metrics.put(metric("Capacité maximale de batterie", null, "%", "Non communiquée par les API utilisées", "La charge actuelle et l'état déclaré ne permettent pas de déduire la capacité maximale."))
        metrics.put(metric("Date de fabrication de l'appareil ou batterie", null, "", "Non communiquée", "La version du système ne prouve pas la date de fabrication."))
        metrics.put(metric("Virus et durée de vie", null, "", "Non analysés", "Cette lecture ne vérifie pas les fichiers personnels et ne prédit pas la date de panne."))
        return JSONObject().apply {
            put("schema_version", 1); put("platform", "Android"); put("device_type", if (isTablet) "android_tablet" else "android")
            put("captured_at_utc", Instant.now().toString()); put("metrics", metrics)
        }
    }

    inner class AtlasBridge {
        @JavascriptInterface fun getLanguage(): String =
            getSharedPreferences("deviceatlas_settings", Context.MODE_PRIVATE).getString("language", "fr") ?: "fr"
        @JavascriptInterface fun setLanguage(language: String) {
            if (language == "fr" || language == "en") {
                getSharedPreferences("deviceatlas_settings", Context.MODE_PRIVATE).edit().putString("language", language).apply()
            }
        }
        @JavascriptInterface fun snapshot(): String = try {
            val report = deviceSnapshot()
            synchronized(historyLock) {
                if (historyPreferences.getBoolean("enabled", false)) {
                    val reports = JSONArray(historyPreferences.getString("reports", "[]") ?: "[]")
                    reports.put(report)
                    if (!historyPreferences.edit().putString("reports", reports.toString()).commit()) {
                        report.put("history_warning", "Enregistrement local impossible pour ce relevé.")
                    }
                }
            }
            report.toString()
        } catch (_: Exception) { JSONObject().put("error", "Lecture indisponible").toString() }
        @JavascriptInterface fun historyState(): String = synchronized(historyLock) {
            try {
                val all = JSONArray(historyPreferences.getString("reports", "[]") ?: "[]")
                val visible = JSONArray()
                for (i in (all.length() - 50).coerceAtLeast(0) until all.length()) visible.put(all.getJSONObject(i))
                JSONObject().put("enabled", historyPreferences.getBoolean("enabled", false)).put("count", all.length()).put("reports", visible).toString()
            } catch (_: Exception) { JSONObject().put("error", "Historique local illisible").toString() }
        }
        @JavascriptInterface fun setHistoryEnabled(enabled: Boolean): String {
            synchronized(historyLock) { historyPreferences.edit().putBoolean("enabled", enabled).commit() }
            return historyState()
        }
        @JavascriptInterface fun clearHistory(): String {
            synchronized(historyLock) { historyPreferences.edit().remove("reports").commit() }
            return historyState()
        }
        @JavascriptInterface fun shareReport(report: String) {
            if (report.length > 50000 || runCatching { JSONObject(report) }.isFailure) return
            runOnUiThread {
                val intent = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, report)
                runCatching { startActivity(Intent.createChooser(intent, "Partager le rapport DeviceAtlas")) }
            }
        }
    }

    override fun onDestroy() {
        webView.removeJavascriptInterface("AtlasNative")
        webView.destroy()
        super.onDestroy()
    }
}
