package com.fastresponse.location.technician

import android.content.Context // ✅ THIS WAS MISSING
import android.content.Intent
import com.facebook.react.bridge.*

class ForegroundLocationModule(private val reactContext: ReactApplicationContext) :
        ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "ForegroundLocation"

    private fun saveToken(token: String) {
        val prefs = reactContext.getSharedPreferences("APP_PREFS", Context.MODE_PRIVATE)
        prefs.edit().putString("AUTH_TOKEN", token).apply()
        println("🔑 TOKEN SAVED IN NATIVE: $token")
    }

    private fun saveBaseUrl(baseUrl: String) {
        val prefs = reactContext.getSharedPreferences("APP_PREFS", Context.MODE_PRIVATE)
        prefs.edit().putString("BASE_URL", baseUrl).apply()
    }

    @ReactMethod
    fun start(options: ReadableMap) {
        val token = options.getString("token") ?: ""
        val baseUrl = options.getString("baseUrl") ?: ""
        val orderId = options.getString("orderId") ?: ""
        val customerName = options.getString("customerName") ?: ""
        val serviceName = options.getString("serviceName") ?: ""
        val address = options.getString("address") ?: ""
        val locationMap = options.getMap("clientLocation")
        val lat = locationMap?.getDouble("lat") ?: 0.0
        val lng = locationMap?.getDouble("lng") ?: 0.0
        println("🚀 Foreground START")
        println("🔑 Token: $token")
        println("🌍 BaseUrl: $baseUrl")

        saveToken(token)
        saveBaseUrl(baseUrl)

        val intent = Intent(reactContext, ForegroundLocationService::class.java)
        intent.putExtra("orderId", orderId)
        intent.putExtra("customerName", customerName)
        intent.putExtra("serviceName", serviceName)
        intent.putExtra("address", address)
        intent.putExtra("lat", lat)
        intent.putExtra("lng", lng)

        reactContext.startForegroundService(intent)
    }

    @ReactMethod
    fun stop() {
        println("🛑 Foreground Service STOP called")
        val intent = Intent(reactContext, ForegroundLocationService::class.java)
        reactContext.stopService(intent)
    }
}
