package com.fastresponse.location.technician

import android.content.Context // ✅ THIS WAS MISSING
import android.content.Intent
import com.facebook.react.bridge.*
import org.json.JSONObject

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



private fun convertReadableMapToJson(map: ReadableMap): JSONObject {

    val iterator = map.keySetIterator()
    val json = JSONObject()

    while (iterator.hasNextKey()) {

        val key = iterator.nextKey()

        when (map.getType(key)) {

            ReadableType.String -> json.put(key, map.getString(key))
            ReadableType.Number -> json.put(key, map.getDouble(key))
            ReadableType.Boolean -> json.put(key, map.getBoolean(key))
            ReadableType.Map -> json.put(
                key,
                convertReadableMapToJson(map.getMap(key)!!)
            )
            else -> json.put(key, JSONObject.NULL)
        }
    }

    return json
}

    @ReactMethod
    fun start(options: ReadableMap) {
        val token = options.getString("token") ?: ""
        val baseUrl = options.getString("baseUrl") ?: ""
        // val orderId = options.getString("orderId") ?: ""
        // val customerName = options.getString("customerName") ?: ""
        // val serviceName = options.getString("serviceName") ?: ""
        // val address = options.getString("address") ?: ""
        // val locationMap = options.getMap("clientLocation")
        // val lat = locationMap?.getDouble("lat") ?: 0.0
        // val lng = locationMap?.getDouble("lng") ?: 0.0

    val jobMap = options.getMap("jobData")
        println("🚀 Foreground START")
        println("🔑 Token: $token")
        println("🌍 BaseUrl: $baseUrl")


   if (jobMap != null) {

        val jobJson = convertReadableMapToJson(jobMap)

        val prefs = reactContext.getSharedPreferences("TRACKING_SESSION", Context.MODE_PRIVATE)

        prefs.edit()
            .putString("JOB_DATA", jobJson.toString())
            .apply()
    }

        saveToken(token)
        saveBaseUrl(baseUrl)

        val intent = Intent(reactContext, ForegroundLocationService::class.java)
        // intent.putExtra("orderId", orderId)
        // intent.putExtra("customerName", customerName)
        // intent.putExtra("serviceName", serviceName)
        // intent.putExtra("address", address)
        // intent.putExtra("lat", lat)
        // intent.putExtra("lng", lng)

        reactContext.startForegroundService(intent)
    }

    @ReactMethod
    fun stop() {
        println("🛑 Foreground Service STOP called")
        val intent = Intent(reactContext, ForegroundLocationService::class.java)
        reactContext.stopService(intent)
    }
}
