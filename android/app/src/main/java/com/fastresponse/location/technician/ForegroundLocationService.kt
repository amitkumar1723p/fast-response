package com.fastresponse.location.technician

import android.app.*
import android.content.Intent
import android.net.Uri
import android.os.*
import android.support.v4.media.MediaMetadataCompat
import android.support.v4.media.session.MediaSessionCompat
import android.support.v4.media.session.PlaybackStateCompat
import androidx.core.app.NotificationCompat
import com.fastresponse.R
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
    private val handler = Handler(Looper.getMainLooper())

    // private val mediaKeepAlive =
    //         object : Runnable {

    //             override fun run() {

    //                 val state =
    //                         PlaybackStateCompat.Builder()
    //                                 .setState(PlaybackStateCompat.STATE_PLAYING, 0, 1f)
    //                                 .build()

    //                 mediaSession.setPlaybackState(state)

    //                 handler.postDelayed(this, 5000)
    //             }
    //         }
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
        mediaSession.setCallback(object : MediaSessionCompat.Callback() {})

        // mediaSession.isActive = true
        // mediaSession.setFlags(
        //         MediaSessionCompat.FLAG_HANDLES_MEDIA_BUTTONS or
        //                 MediaSessionCompat.FLAG_HANDLES_TRANSPORT_CONTROLS
        // )

        val state =
                PlaybackStateCompat.Builder()
                        // .setActions(
                        //         PlaybackStateCompat.ACTION_PLAY_PAUSE or
                        //                 PlaybackStateCompat.ACTION_PLAY or
                        //                 PlaybackStateCompat.ACTION_PAUSE
                        // )
                        .setState(PlaybackStateCompat.STATE_PLAYING, 0, 0f)
                        .build()

        mediaSession.setPlaybackState(state)
        mediaSession.isActive = true
        val metadata =
                MediaMetadataCompat.Builder()
                        .putString(MediaMetadataCompat.METADATA_KEY_TITLE, "Technician Tracking")
                        .putString(MediaMetadataCompat.METADATA_KEY_ARTIST, "FastResponse")
                        .build()
        mediaSession.setMetadata(metadata)
        // handler.post(mediaKeepAlive)
        startForeground(101, createNotification())
    }

    private fun loadJobData(): JSONObject? {

        val prefs = getSharedPreferences("TRACKING_SESSION", MODE_PRIVATE)
        val job = prefs.getString("JOB_DATA", null)

        return if (job != null) JSONObject(job) else null
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        println("♻️ Service restarted (START_STICKY)")

        val job = loadJobData()
        if (job != null) {

            orderId = job.optString("orderId")
            customerName = job.optString("customerName")
            serviceName = job.optString("serviceName")
            address = job.optString("address")

            val location = job.optJSONObject("clientLocation")

            lat = location?.optDouble("lat")
            lng = location?.optDouble("lng")
        }

        val title = serviceName ?: "Ongoing Job"
        val sub = address ?: "Tap to Resume"
        println("Notificaiton Cannel Created ......")
        // val manager = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        // 🔥 UPDATE FOREGROUND NOTIFICATION
        // startForeground(101, createNotification("🚀 $title - $sub"))
        // manager.notify(101, createNotification("🚀 $title - $sub"))
        startForeground(101, createNotification())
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
    private fun createNotification(): Notification {

        val channelId = "tracking_channel"
        val manager = getSystemService(NotificationManager::class.java)
        val dummyIntent =
                PendingIntent.getBroadcast(
                        this,
                        0,
                        Intent("TRACKING_MEDIA"),
                        PendingIntent.FLAG_IMMUTABLE
                )

        val action =
                NotificationCompat.Action(
                        android.R.drawable.ic_menu_mylocation,
                        "Tracking",
                        dummyIntent
                )
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {

            val channel =
                    NotificationChannel(
                                    channelId,
                                    "Live Technician Tracking",
                                    NotificationManager.IMPORTANCE_LOW
                            )
                            .apply {
                                lockscreenVisibility = Notification.VISIBILITY_PUBLIC
                                setSound(null, null)
                                enableVibration(false)
                                setShowBadge(false)
                            }

            manager.createNotificationChannel(channel)
        }

        val safeLat = lat ?: 0.0
        val safeLng = lng ?: 0.0

        val intent =
                Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse("google.navigation:q=$safeLat,$safeLng&mode=d")
                )
        intent.setPackage("com.google.android.apps.maps")
        intent.flags = Intent.FLAG_ACTIVITY_NEW_TASK

        val pendingIntent =
                PendingIntent.getActivity(
                        this,
                        100,
                        intent,
                        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )

        val notification =
                NotificationCompat.Builder(this, channelId)
                        .setContentTitle("🚗 On the way to ${customerName}")
                        .setContentText("$serviceName • Live Tracking Active")
                        .setSubText(address)
                        .setSmallIcon(android.R.drawable.ic_menu_mylocation)
                        .setOngoing(true)
                        .setAutoCancel(false)
                        .setOnlyAlertOnce(true)
                        .setCategory(NotificationCompat.CATEGORY_NAVIGATION)
                        .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                        .setContentIntent(pendingIntent)
                        .setStyle(
                                androidx.media.app.NotificationCompat.MediaStyle()
                                        .setMediaSession(mediaSession.sessionToken)
                        )
                        .setForegroundServiceBehavior(
                                NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE
                        )
                        .build()

        notification.flags = notification.flags or Notification.FLAG_NO_CLEAR

        return notification
    }

    override fun onDestroy() {
        println("💀 Service destroyed")
        fusedClient.removeLocationUpdates(locationCallback)
        super.onDestroy()
    }

    override fun onBind(intent: Intent?) = null
}
