package com.fastresponse.location

import android.app.Activity
import android.content.Context
import android.location.LocationManager
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.google.android.gms.common.api.ResolvableApiException
import com.google.android.gms.location.LocationRequest
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.LocationSettingsRequest
import com.google.android.gms.location.Priority

class GpsModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "GpsModule"

    // ✅ 1) Check GPS status
    @ReactMethod
    fun isGpsEnabled(promise: Promise) {
        val locationManager =
            reactContext.getSystemService(Context.LOCATION_SERVICE) as LocationManager
        val isEnabled = locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER)
        promise.resolve(isEnabled)
    }

    // ✅ 2) Show GPS enable popup
    @ReactMethod
    fun enableGps(promise: Promise) {
        val activity: Activity? = reactContext.currentActivity

        if (activity == null) {
            promise.reject("ACTIVITY_NULL", "Activity not found")
            return
        }

        val locationRequest = LocationRequest.Builder(
            Priority.PRIORITY_HIGH_ACCURACY,
            1000
        ).build()

        val builder = LocationSettingsRequest.Builder()
            .addLocationRequest(locationRequest)
            .setAlwaysShow(true)

        val client = LocationServices.getSettingsClient(activity)
        val task = client.checkLocationSettings(builder.build())

        task.addOnSuccessListener {
            promise.resolve(true)
        }

        task.addOnFailureListener { exception ->
            if (exception is ResolvableApiException) {
                try {
                    exception.startResolutionForResult(activity, 1001)
                } catch (e: Exception) {
                    promise.reject("ERROR", e.message)
                }
            } else {
                promise.reject("GPS_OFF", "GPS disabled")
            }
        }
    }
}
