  package com.fastresponse

  import android.app.Application
  import com.facebook.react.PackageList
  import com.facebook.react.ReactApplication
  import com.facebook.react.ReactHost
  import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
  import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
  import com.fastresponse.nativeMap.NativeTrackingMapPackage
  import com.fastresponse.location.GpsPackage // ✅ add this
  import com.fastresponse.location.CustomLocationPackage// ✅ add this
import com.fastresponse.location.technician.ForegroundLocationPackage
  class MainApplication : Application(), ReactApplication {

    override val reactHost: ReactHost by lazy {
      getDefaultReactHost(
        context = applicationContext,
        packageList =
          PackageList(this).packages.apply {
            add(NativeTrackingMapPackage())
             add(GpsPackage()) 
             add(CustomLocationPackage())
              add(ForegroundLocationPackage())
               // ✅ ADD THIS
             // ✅ add this
            // Packages that cannot be autolinked yet can be added manually here, for example:
            // add(MyReactNativePackage())
          },
      )
    }

    override fun onCreate() {
      super.onCreate()
      loadReactNative(this)
    }
  }
