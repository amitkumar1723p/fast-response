package com.fastresponse.nativeMap

import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.annotations.ReactProp
import com.google.android.gms.maps.model.LatLng
import com.google.maps.android.PolyUtil

class NativeTrackingMapManager : SimpleViewManager<NativeTrackingMapView>() {

    override fun getName(): String = "NativeTrackingMap"

    override fun createViewInstance(reactContext: ThemedReactContext): NativeTrackingMapView {
        return NativeTrackingMapView(reactContext)
    }

    @ReactProp(name = "technicianLat")
    fun setTechnicianLat(view: NativeTrackingMapView, lat: Double) {
        // wait lng too
    }

    @ReactProp(name = "technicianLng")
    fun setTechnicianLng(view: NativeTrackingMapView, lng: Double) {
        // wait lat too
    }

    @ReactProp(name = "clientLat") fun setClientLat(view: NativeTrackingMapView, lat: Double) {}

    @ReactProp(name = "clientLng") fun setClientLng(view: NativeTrackingMapView, lng: Double) {}

    // ✅ Better: pass both together as JSON string
    @ReactProp(name = "technician")
    fun setTechnician(view: NativeTrackingMapView, technician: String?) {
        if (technician.isNullOrEmpty()) return
        try {
            val obj = org.json.JSONObject(technician)
            val lat = obj.getDouble("lat")
            val lng = obj.getDouble("lng")
            view.setTechnicianLocation(lat, lng)
        } catch (e: Exception) {}
    }

    @ReactProp(name = "client")
    fun setClient(view: NativeTrackingMapView, client: String?) {
        if (client.isNullOrEmpty()) return
        try {
            val obj = org.json.JSONObject(client)
            val lat = obj.getDouble("lat")
            val lng = obj.getDouble("lng")
            view.setClientLocation(lat, lng)
        } catch (e: Exception) {}
    }

    // ✅ Polyline encoded string from backend (Google overview_polyline.points)
    @ReactProp(name = "polyline")
    fun setPolyline(view: NativeTrackingMapView, encoded: String?) {
        if (encoded.isNullOrEmpty()) return
        try {
            val points: List<LatLng> = PolyUtil.decode(encoded)
            view.setPolyline(points)
        } catch (e: Exception) {}
    }

    @ReactProp(name = "followTechnician")
    fun setFollowTechnician(view: NativeTrackingMapView, follow: Boolean) {
        view.setFollowTechnician(follow)
    }

    @ReactProp(name = "googleApiKey")
fun setGoogleApiKey(view: NativeTrackingMapView, key: String?) {
    view.setGoogleApiKey(key)
}

    override fun onAfterUpdateTransaction(view: NativeTrackingMapView) {
        super.onAfterUpdateTransaction(view)
        view.onResume()
    }

    override fun onDropViewInstance(view: NativeTrackingMapView) {
        super.onDropViewInstance(view)
        view.onPause()
        view.onDestroy()
    }
}
