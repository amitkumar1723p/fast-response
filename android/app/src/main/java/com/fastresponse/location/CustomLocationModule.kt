package com.fastresponse.location

import android.annotation.SuppressLint
import android.app.Activity
import android.os.Handler
import android.os.Looper
import com.facebook.react.bridge.*
import com.google.android.gms.location.*

class CustomLocationModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val fusedClient = LocationServices.getFusedLocationProviderClient(reactContext)

    override fun getName(): String = "CustomLocationModule"

    // 🎯 PRO CONFIG (Uber / UrbanClap style)
    private val ACCURACY_THRESHOLD = 20f      // bhai: 20m = exact location
    private val MAX_WAIT_TIME = 5000L         // bhai: max 5 sec wait
    private val MAX_SAMPLES = 5               // bhai: max 5 samples
    private val MAX_RETRY = 2                 // bhai: retry 2 times only

    private var bestLocation: WritableMap? = null
    private var locationCallback: LocationCallback? = null
    private var sampleCount = 0
    private var retryCount = 0
    private var isResolved = false

    private var timeoutHandler: Handler? = null
    private var timeoutRunnable: Runnable? = null

    @SuppressLint("MissingPermission")
    @ReactMethod
    fun getCurrentLocation(promise: Promise) {

        val activity: Activity? = reactContext.currentActivity
        if (activity == null) {
            promise.reject("ACTIVITY_NULL", "Activity not found")
            return
        }

        // 🔄 Reset state every call (bhai important)
        bestLocation = null
        sampleCount = 0
        retryCount = 0
        isResolved = false

        // ============================
        // ⚡ STEP 1: FAST lastLocation (only if fresh)
        // ============================
        fusedClient.lastLocation.addOnSuccessListener { lastLoc ->

            if (lastLoc != null) {
                val age = System.currentTimeMillis() - lastLoc.time

                // bhai: ignore old location (>10 sec)
                if (age < 10000) {
                    val map = Arguments.createMap()
                    map.putDouble("latitude", lastLoc.latitude)
                    map.putDouble("longitude", lastLoc.longitude)
                    map.putDouble("accuracy", lastLoc.accuracy.toDouble())

                    bestLocation = map
                }
            }

            // 🔥 Start high accuracy GPS updates
            startHighAccuracyUpdates(activity, promise)
        }
    }

    @SuppressLint("MissingPermission")
    private fun startHighAccuracyUpdates(activity: Activity, promise: Promise) {

        val request = LocationRequest.Builder(
            Priority.PRIORITY_HIGH_ACCURACY,
            1000 // bhai: every 1 sec
        )
            .setMinUpdateDistanceMeters(0f)
            .build()

        locationCallback = object : LocationCallback() {

            override fun onLocationResult(result: LocationResult) {
                if (isResolved) return // bhai: avoid multiple resolve

                val loc = result.lastLocation ?: return
                sampleCount++

                val accuracy = loc.accuracy

                val map = Arguments.createMap()
                map.putDouble("latitude", loc.latitude)
                map.putDouble("longitude", loc.longitude)
                map.putDouble("accuracy", accuracy.toDouble())

                // 🧠 bhai: choose best accuracy
                if (bestLocation == null ||
                    accuracy < bestLocation!!.getDouble("accuracy").toFloat()
                ) {
                    bestLocation = map
                }

                // 🎯 Exact location found
                if (accuracy <= ACCURACY_THRESHOLD) {
                    resolveLocation(promise)
                    return
                }

                // 🔁 Max samples reached
                if (sampleCount >= MAX_SAMPLES) {
                    stopUpdates()
                    smartRetry(activity, promise)
                }
            }
        }

        fusedClient.requestLocationUpdates(
            request,
            locationCallback!!,
            activity.mainLooper
        )

        // ⏱️ Timeout fallback
        timeoutHandler = Handler(Looper.getMainLooper())
        timeoutRunnable = Runnable {
            if (!isResolved) {
                stopUpdates()
                smartRetry(activity, promise)
            }
        }
        timeoutHandler?.postDelayed(timeoutRunnable!!, MAX_WAIT_TIME)
    }

    // 🔁 Retry logic (limited)
    private fun smartRetry(activity: Activity, promise: Promise) {
        if (retryCount < MAX_RETRY) {
            retryCount++
            sampleCount = 0
            startHighAccuracyUpdates(activity, promise)
        } else {
            resolveLocation(promise)
        }
    }

    // 🎯 Final resolve logic
    private fun resolveLocation(promise: Promise) {
        if (isResolved) return
        isResolved = true

        stopUpdates()
        timeoutHandler?.removeCallbacks(timeoutRunnable!!)

        if (bestLocation != null) {
            promise.resolve(bestLocation)
        } else {
            promise.reject("LOCATION_FAILED", "Unable to get accurate location")
        }
    }

    // 🔋 Stop GPS updates (battery save)
    private fun stopUpdates() {
        if (locationCallback != null) {
            fusedClient.removeLocationUpdates(locationCallback!!)
            locationCallback = null
        }
    }
}
