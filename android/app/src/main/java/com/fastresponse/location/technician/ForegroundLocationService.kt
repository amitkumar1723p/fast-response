package com.fastresponse.location.technician

import android.app.*
import android.content.Intent
import android.os.*
import androidx.core.app.NotificationCompat
import com.google.android.gms.location.*
import okhttp3.*
import org.json.JSONObject
import okhttp3.MediaType.Companion.toMediaType
import java.io.IOException

class ForegroundLocationService : Service() {

    private lateinit var fusedClient: FusedLocationProviderClient
    private lateinit var locationCallback: LocationCallback
    private val client = OkHttpClient()

    override fun onCreate() {
        super.onCreate()

        println("🔥 ForegroundLocationService CREATED")

        fusedClient = LocationServices.getFusedLocationProviderClient(this)

        startForeground(101, createNotification("Tracking Technisan  location..."))

        startLocationUpdates()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        println("♻️ Service restarted (START_STICKY)")
        return START_STICKY
    }

    private fun startLocationUpdates() {
        val request = LocationRequest.Builder(
            Priority.PRIORITY_HIGH_ACCURACY,
            8000L
        ).build()

        locationCallback = object : LocationCallback() {
            override fun onLocationResult(result: LocationResult) {
                val loc = result.lastLocation ?: return
                println("📍 Location: ${loc.latitude}, ${loc.longitude}")
                sendLocationToBackend(loc)
            }
        }

        fusedClient.requestLocationUpdates(
            request,
            locationCallback,
            Looper.getMainLooper()
        )
    }

    private fun getToken(): String? {
        val prefs = getSharedPreferences("APP_PREFS", MODE_PRIVATE)
        return prefs.getString("AUTH_TOKEN", null)
    }
    private fun getBaseUrl(): String? {
    val prefs = getSharedPreferences("APP_PREFS", MODE_PRIVATE)
    return prefs.getString("BASE_URL", null)
}

    private fun sendLocationToBackend(location: android.location.Location) {
        val token = getToken()
        println("🔑 Token used in API: $token")

        val json = JSONObject().apply {
            put("lat", location.latitude)
            put("lng", location.longitude)
            put("speed", location.speed)
            put("accuracy", location.accuracy)
            put("batteryLevel", getBatteryLevel())
            put("gpsEnabled", isGpsEnabled())
            put("internetEnabled", isInternetAvailable())
        }

        println("📡 Payload: $json")

        // ❌ If no internet → save offline
        if (!isInternetAvailable()) {
            println("⚠️ No Internet → saving offline")
            saveOffline(json.toString())
            return
        }

        val body = RequestBody.create(
            "application/json".toMediaType(),
            json.toString()
        )

val baseUrl = getBaseUrl() ?: return
        val req = Request.Builder()
             .url("$baseUrl")
            .post(body)
            .addHeader("Authorization", "Bearer ${token ?: ""}")
            .build()

        client.newCall(req).enqueue(object : Callback {
            override fun onFailure(call: Call, e: IOException) {
                println("❌ API FAILED: ${e.message}")
                saveOffline(json.toString())
            }

            override fun onResponse(call: Call, response: Response) {
                println("✅ API SUCCESS")
                response.close()
            }
        })
    }

    private fun getBatteryLevel(): Int {
        val bm = getSystemService(BATTERY_SERVICE) as BatteryManager
        return bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
    }

    private fun isGpsEnabled(): Boolean {
        val lm = getSystemService(LOCATION_SERVICE) as android.location.LocationManager
        return lm.isProviderEnabled(android.location.LocationManager.GPS_PROVIDER)
    }

    private fun isInternetAvailable(): Boolean {
        val cm = getSystemService(CONNECTIVITY_SERVICE) as android.net.ConnectivityManager
        val network = cm.activeNetworkInfo
        return network != null && network.isConnected
    }

    private fun saveOffline(data: String) {
        val prefs = getSharedPreferences("OFFLINE_LOC", MODE_PRIVATE)
        val old = prefs.getString("QUEUE", "") ?: ""
        prefs.edit().putString("QUEUE", old + "\n" + data).apply()
        println("💾 Location saved offline")
    }

    private fun createNotification(text: String): Notification {
        val channelId = "location_channel"

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                channelId,
                "Location Tracking",
                NotificationManager.IMPORTANCE_LOW
            )
            getSystemService(NotificationManager::class.java)
                .createNotificationChannel(channel)
        }

        return NotificationCompat.Builder(this, channelId)
            .setContentTitle("FastResponse")
            .setContentText(text)
            .setSmallIcon(android.R.drawable.ic_menu_mylocation)
            .setOngoing(true)
            .build()
    }

    override fun onDestroy() {
        println("💀 Service destroyed")
        fusedClient.removeLocationUpdates(locationCallback)
        super.onDestroy()
    }

    override fun onBind(intent: Intent?) = null
}
