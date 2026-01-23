package com.fastresponse.nativeMap

import android.content.Context
import android.graphics.Color
import android.widget.FrameLayout
import com.google.android.gms.maps.*
import com.google.android.gms.maps.MapView
import com.google.android.gms.maps.model.*

class NativeTrackingMapView(context: Context) : FrameLayout(context), OnMapReadyCallback {
    private var pendingTech: LatLng? = null
    private var pendingClient: LatLng? = null
    private var pendingPolyline: List<LatLng>? = null
    private var mapView: MapView = MapView(context)
    private var googleMap: GoogleMap? = null
  private var cameraFittedOnce = false

    private var technicianMarker: Marker? = null
    private var clientMarker: Marker? = null

    private var polyline: Polyline? = null

    init {
        addView(mapView)
        mapView.onCreate(null)
        mapView.getMapAsync(this)
    }

    override fun onMapReady(map: GoogleMap) {
        googleMap = map
        map.uiSettings.isZoomControlsEnabled = true
        map.mapType = GoogleMap.MAP_TYPE_NORMAL

        // ✅ APPLY pending markers
        pendingClient?.let { setClientLocation(it.latitude, it.longitude) }

        pendingTech?.let { setTechnicianLocation(it.latitude, it.longitude) }

        // ✅ APPLY pending polyline
        pendingPolyline?.let { setPolyline(it) }
    }


private fun fitBothMarkersOnce() {
    val map = googleMap ?: return
    val tech = technicianMarker?.position ?: return
    val cli = clientMarker?.position ?: return

    if (cameraFittedOnce) return

    val bounds = LatLngBounds.Builder()
        .include(tech)
        .include(cli)
        .build()

    map.animateCamera(CameraUpdateFactory.newLatLngBounds(bounds, 180))
    cameraFittedOnce = true
}


    // ✅ Client location
    fun setClientLocation(lat: Double, lng: Double) {
        val pos = LatLng(lat, lng)
        pendingClient = pos

        val map = googleMap ?: return

        if (clientMarker == null) {
            clientMarker =
                    map.addMarker(
                            MarkerOptions()
                                    .position(pos)
                                    .title("Client")
                                    .icon(
                                            BitmapDescriptorFactory.defaultMarker(
                                                    BitmapDescriptorFactory.HUE_BLUE
                                            )
                                    )
                    )
        } else {
            clientMarker?.position = pos
        }
fitBothMarkersOnce()
    }

    // ✅ Technician location (smooth move)
    fun setTechnicianLocation(lat: Double, lng: Double) {
        val newPos = LatLng(lat, lng)
        pendingTech = newPos

        val map = googleMap ?: return

        if (technicianMarker == null) {
            technicianMarker = map.addMarker(MarkerOptions().position(newPos).title("Technician"))
        } else {
            animateMarker(technicianMarker!!, newPos)
        }
fitBothMarkersOnce()
         
    }

    // ✅ Polyline draw
    fun setPolyline(points: List<LatLng>) {
        pendingPolyline = points

        val map = googleMap ?: return
        polyline?.remove()

        polyline =
                map.addPolyline(
                        PolylineOptions()
                                .addAll(points)
                                .width(10f)
                                .color(Color.parseColor("#2563EB"))
                )
    }

    private fun animateMarker(marker: Marker, to: LatLng) {
        val from = marker.position
        val start = System.currentTimeMillis()
        val duration = 1000L

        val handler = android.os.Handler(android.os.Looper.getMainLooper())
        handler.post(
                object : Runnable {
                    override fun run() {
                        val t =
                                ((System.currentTimeMillis() - start).toFloat() / duration)
                                        .coerceAtMost(1f)
                        val lat = from.latitude + (to.latitude - from.latitude) * t
                        val lng = from.longitude + (to.longitude - from.longitude) * t
                        marker.position = LatLng(lat, lng)

                        if (t < 1f) handler.postDelayed(this, 16)
                    }
                }
        )
    }

    private fun fitBothMarkers() {
        val map = googleMap ?: return
        val tech = technicianMarker?.position ?: return
        val cli = clientMarker?.position ?: return

        val bounds = LatLngBounds.Builder().include(tech).include(cli).build()

        // ✅ padding = 150px (adjust)
        map.animateCamera(CameraUpdateFactory.newLatLngBounds(bounds, 150))
    }

    // 🔥 Lifecycle bind (important)
    fun onResume() = mapView.onResume()
    fun onPause() = mapView.onPause()
    fun onDestroy() = mapView.onDestroy()
}
