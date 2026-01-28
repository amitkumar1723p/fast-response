package com.fastresponse.location

import android.annotation.SuppressLint
import android.app.Activity
import com.facebook.react.bridge.*
import com.google.android.gms.location.*

class CustomLocationModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val fusedClient = LocationServices.getFusedLocationProviderClient(reactContext)

    override fun getName(): String = "CustomLocationModule"

    @SuppressLint("MissingPermission")
    @ReactMethod
    fun getCurrentLocation(promise: Promise) {
        val activity: Activity? = reactContext.currentActivity

        if (activity == null) {
            promise.reject("ACTIVITY_NULL", "Activity not found")
            return
        }

        val request = LocationRequest.Builder(
            Priority.PRIORITY_HIGH_ACCURACY,
            1000
        ).build()

        fusedClient.lastLocation.addOnSuccessListener { location ->
            if (location != null) {
                val map = Arguments.createMap()
                map.putDouble("latitude", location.latitude)
                map.putDouble("longitude", location.longitude)
                map.putDouble("accuracy", location.accuracy.toDouble())
                promise.resolve(map)
            } else {
                fusedClient.requestLocationUpdates(
                    request,
                    object : LocationCallback() {
                        override fun onLocationResult(result: LocationResult) {
                            val loc = result.lastLocation
                            if (loc != null) {
                                val map = Arguments.createMap()
                                map.putDouble("latitude", loc.latitude)
                                map.putDouble("longitude", loc.longitude)
                                map.putDouble("accuracy", loc.accuracy.toDouble())
                                promise.resolve(map)
                                fusedClient.removeLocationUpdates(this)
                            } else {
                                promise.reject("LOCATION_NULL", "Location not found")
                            }
                        }
                    },
                    activity.mainLooper
                )
            }
        }.addOnFailureListener {
            promise.reject("LOCATION_ERROR", it.message)
        }
    }
}
