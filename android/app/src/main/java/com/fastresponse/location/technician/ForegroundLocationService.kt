package com.fastresponse.location.technician

import android.app.*
import android.content.Intent
import android.net.Uri
import android.os.*
import android.support.v4.media.session.MediaSessionCompat
import android.support.v4.media.session.PlaybackStateCompat
import androidx.core.app.NotificationCompat
import androidx.media.app.NotificationCompat.MediaStyle
import com.google.android.gms.location.*
import java.io.IOException
import okhttp3.*
import okhttp3.MediaType.Companion.toMediaType
import org.json.JSONObject

class ForegroundLocationService : Service() {

    private lateinit var fusedClient: FusedLocationProviderClient
    private lateinit var locationCallback: LocationCallback
    private val client = OkHttpClient()
    //     notification banner data
    private var orderId: String? = null
    private var customerName: String? = null
    private var serviceName: String? = null
    private var address: String? = null

    private var lat: Double? = null
    private var lng: Double? = null
    private lateinit var mediaSession: MediaSessionCompat
    override fun onCreate() {
        super.onCreate()

        println("🔥 ForegroundLocationService CREATED")

        fusedClient = LocationServices.getFusedLocationProviderClient(this)

        // startForeground(101, createNotification("Tracking Technisan  location...")).  //
        // notification banner  show  that why comment this line

        // startLocationUpdates()

        // MUST CALL FIRST

        // 🔥 MEDIA SESSION (THIS IS THE MAGIC)
        mediaSession = MediaSessionCompat(this, "TrackingSession")
        mediaSession.isActive = true

        // val state =
        //         PlaybackStateCompat.Builder()
        //                 .setActions(
        //                         PlaybackStateCompat.ACTION_PLAY or
        // PlaybackStateCompat.ACTION_PAUSE
        //                 )
        //                 .setState(PlaybackStateCompat.STATE_PLAYING, 0, 1f)
        //                 .build()
        val state =
                PlaybackStateCompat.Builder()
                        .setState(PlaybackStateCompat.STATE_PLAYING, 0, 0f)
                        .build()

        mediaSession.setPlaybackState(state)
        startForeground(101, createNotification("Starting Tracking..."))
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        println("♻️ Service restarted (START_STICKY)")
        lat = intent?.getDoubleExtra("lat", 0.0)
        lng = intent?.getDoubleExtra("lng", 0.0)
        orderId = intent?.getStringExtra("orderId")
        customerName = intent?.getStringExtra("customerName")
        serviceName = intent?.getStringExtra("serviceName")
        address = intent?.getStringExtra("address")

        val title = serviceName ?: "Ongoing Job"
        val sub = address ?: "Tap to Resume"
        println("Notificaiton Cannel Created ......")
        // val manager = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        // 🔥 UPDATE FOREGROUND NOTIFICATION
        // startForeground(101, createNotification("🚀 $title - $sub"))
        // manager.notify(101, createNotification("🚀 $title - $sub"))
        startForeground(101, createNotification("🚀 $title - $sub"))
        // 🔥 NOW START LOCATION
        startLocationUpdates()
        // startForeground(101, createNotification("🚀 $title - $sub"))
        return START_STICKY
    }

    override fun onTaskRemoved(rootIntent: Intent?) {

        val restartIntent = Intent(applicationContext, ForegroundLocationService::class.java)

        val pendingIntent =
                PendingIntent.getService(
                        this,
                        1,
                        restartIntent,
                        PendingIntent.FLAG_ONE_SHOT or PendingIntent.FLAG_IMMUTABLE
                )

        val alarm = getSystemService(ALARM_SERVICE) as AlarmManager

        alarm.set(
                AlarmManager.ELAPSED_REALTIME,
                SystemClock.elapsedRealtime() + 1000,
                pendingIntent
        )

        super.onTaskRemoved(rootIntent)
    }
    private fun startLocationUpdates() {
        val request = LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 8000L).build()

        locationCallback =
                object : LocationCallback() {
                    override fun onLocationResult(result: LocationResult) {
                        val loc = result.lastLocation ?: return
                        println("📍 Location: ${loc.latitude}, ${loc.longitude}")
                        sendLocationToBackend(loc)
                    }
                }

        fusedClient.requestLocationUpdates(request, locationCallback, Looper.getMainLooper())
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

        val json =
                JSONObject().apply {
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

        val body = RequestBody.create("application/json".toMediaType(), json.toString())

        val baseUrl = getBaseUrl() ?: return
        val req =
                Request.Builder()
                        .url("$baseUrl")
                        .post(body)
                        .addHeader("Authorization", "Bearer ${token ?: ""}")
                        .build()

        client.newCall(req)
                .enqueue(
                        object : Callback {
                            override fun onFailure(call: Call, e: IOException) {
                                println("❌ API FAILED: ${e.message}")
                                saveOffline(json.toString())
                            }

                            override fun onResponse(call: Call, response: Response) {
                                println("✅ API SUCCESS")
                                response.close()
                            }
                        }
                )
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
    // private fun getMapIntent(): PendingIntent {

    //     val intent =
    //             Intent(Intent.ACTION_VIEW).apply {

    //                 data = android.net.Uri.parse("google.navigation:q=$address")
    //                 setPackage("com.google.android.apps.maps")
    //             }

    //     return PendingIntent.getActivity(
    //             this,
    //             0,
    //             intent,
    //             PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    //     )
    // }
    private fun getMapIntent(): PendingIntent {

        val uri = Uri.parse("google.navigation:q=${lat},${lng}&mode=d")

        val intent = Intent(Intent.ACTION_VIEW, uri)
        intent.setPackage("com.google.android.apps.maps")

        return PendingIntent.getActivity(
                this,
                0,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }
    private fun createNotification(text: String): Notification {

        val channelId = "location_channel"

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel =
                    NotificationChannel(
                            channelId,
                            "Location Tracking",
                            NotificationManager.IMPORTANCE_LOW
                    )
            getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
        }

        val notification =
                NotificationCompat.Builder(this, channelId)
                        .setContentTitle(serviceName ?: "FastResponse-Ongoing Job")
                        .setContentText("Navigating to customer location")
                        .setSubText(address)
                        .setSmallIcon(android.R.drawable.ic_menu_mylocation)
                        .setOngoing(true)
                        .setAutoCancel(false)
                        .setOnlyAlertOnce(true)

                        // .setPriority(NotificationCompat.PRIORITY_LOW)
                        .setCategory(NotificationCompat.CATEGORY_TRANSPORT)
                        .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                        .setContentIntent(getMapIntent())
                        // .setStyle(
                        //         MediaStyle()
                        //                 .setMediaSession(mediaSession.sessionToken)
                        //                 .setShowActionsInCompactView()
                        // )
                        .setStyle(MediaStyle().setMediaSession(mediaSession.sessionToken))
                        // .setCategory(NotificationCompat.CATEGORY_SERVICE)
                        // .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                        // .setForegroundServiceBehavior(
                        //         NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE
                        // )
                        .build()

        // 🔥 THIS IS THE CORRECT WAY
        //   notification.flags = notification.flags or Notification.FLAG_NO_CLEAR

        return notification
    }

    override fun onDestroy() {
        println("💀 Service destroyed")
        fusedClient.removeLocationUpdates(locationCallback)
        super.onDestroy()
    }

    override fun onBind(intent: Intent?) = null
}
