import { useCallback } from "react";
import { PermissionsAndroid, Alert, Linking, Platform } from "react-native";

export default function useTechnicianTrackingPermission() {

  const openSettings = () => Linking.openSettings();

  const requestTrackingPermission = useCallback(async () => {

    if (Platform.OS !== "android") return true;

    try {

      //////////////////////////////////////////////////////
      // STEP 1 — FOREGROUND LOCATION
      //////////////////////////////////////////////////////

      const fg = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
      ]);
        console.log(fg ,"fg")

      const fineGranted =
        fg[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] === "granted";
  
      if (!fineGranted) {
        Alert.alert(
          "Location Permission Needed",
          "Please allow location permission to start live tracking.",
          [{ text: "Open Settings", onPress: openSettings }]
        );
        return false;
      }

      //////////////////////////////////////////////////////
      // STEP 2 — BACKGROUND LOCATION
      //////////////////////////////////////////////////////

      const bg = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
      );

      if (bg === PermissionsAndroid.RESULTS.GRANTED) {
        return true;
      }

      //////////////////////////////////////////////////////
      // NEVER ASK AGAIN OR DENIED
      //////////////////////////////////////////////////////

      Alert.alert(
        "Background Location Required",
        "To enable live technician tracking, please select 'Allow all the time' in Location permission settings.\n\nSteps:\n1. Tap Location\n2. Select 'Allow all the time'\n3. Return to app",
        [{ text: "Open Settings", onPress: openSettings }]
      );

      return false;

    } catch (e) {
      console.log("Tracking Permission Error:", e);
      return false;
    }

  }, []);

  return { requestTrackingPermission };
}
