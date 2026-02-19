   package com.fastresponse.location.technician

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            println("🔄 Phone restarted → Starting service")
            val serviceIntent = Intent(context, ForegroundLocationService::class.java)
            context.startForegroundService(serviceIntent)
        }
    }
}
