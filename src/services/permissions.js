import { combineSlices } from "@reduxjs/toolkit";
import { Platform, Alert, Linking } from "react-native";
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
} from "react-native-permissions";

export const requestLocationPermission = async () => {
  try {
    let permission;

    // 🔹 Platform specific permission
    if (Platform.OS === "android") {
      permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    } else {
      permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
    }   

    // 🔹 Check current permission status
    const result = await check(permission); 
      console.log(result ,"result" ,result === RESULTS.DENIED)

    switch (result) {
      case RESULTS.GRANTED:
        // ✅ Permission already granted
        return true;

      case RESULTS.DENIED:
        // ⚠️ User denied once, we can ask again
        const requestResult = await request(permission);
         console.log(requestResult ,"requestResult")
        
        return requestResult === RESULTS.GRANTED;

      case RESULTS.BLOCKED:
        // 🚫 User selected "Don't ask again"
        // System will NOT show permission popup again
        Alert.alert(
          "Permission Blocked",
          "Please enable location permission from app settings to use current location.",
          [
            { text: "Cancel", style: "cancel" },
            {
              // 🔹 IMPORTANT: open settings ONLY on button press
              text: "Open Settings",
              onPress: () => Linking.openSettings(),
            },
          ]
        );
        return false;

      default:
        // ❓ Any other state (unavailable, limited, etc.)
        return false;
    }
  } catch (error) {
    // ❌ Safety fallback
    console.log("Permission error:", error);
    return false;
  }
};
