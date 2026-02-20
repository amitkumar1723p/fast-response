import { useEffect, useRef, useCallback } from "react";
import {
  PermissionsAndroid,
  Alert,
  Linking,
  Platform,
  AppState
} from "react-native";

export default function useTechnicianTrackingPermission(onEnabled) {
   const openSettings = () => Linking.openSettings();

  const waitingForBG = useRef(false);
  const appState = useRef(AppState.currentState);

  const requestTrackingPermission = useCallback(async () => {

    if (Platform.OS !== "android") return true;

    //////////////////////////////////////////////////////
    // STEP 1 — FOREGROUND
    //////////////////////////////////////////////////////

    const fg = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
    ]);

    const fineGranted =
      fg[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] ===
      PermissionsAndroid.RESULTS.GRANTED;

       if (!fineGranted) {
        Alert.alert(
          "Location Permission Needed",
          "To enable live technician tracking, please select 'Allow all the time' in Location permission settings.\n\nSteps:\n1. Tap Location\n2. Select 'Allow all the time'\n3. Return to app",
          [{ text: "Open Settings", onPress: openSettings }]
        );
        return false;
      }

    //////////////////////////////////////////////////////
    // STEP 2 — BG ALREADY?
    //////////////////////////////////////////////////////

    const bgGranted = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
    );

    if (bgGranted) return true;

    //////////////////////////////////////////////////////
    // STEP 3 — SEND TO SETTINGS
    //////////////////////////////////////////////////////

    waitingForBG.current = true;

    Alert.alert(
      "Background Location Required",
        "To enable live technician tracking, please select 'Allow all the time' in Location permission settings.\n\nSteps:\n1. Tap Location\n2. Select 'Allow all the time'\n3. Return to app",
      [
        {
          text: "Open Settings",
          onPress: () => Linking.openSettings()
        }
      ]
    );

    return false;

  }, []);

  //////////////////////////////////////////////////////
  // STEP 4 — WHEN USER RETURNS
  //////////////////////////////////////////////////////

  useEffect(() => {

    const sub = AppState.addEventListener("change", async (nextState) => {

      if (
        appState.current.match(/inactive|background/) &&
        nextState === "active" &&
        waitingForBG.current
      ) {

        const granted = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
        );

        if (granted) {
          waitingForBG.current = false;
          onEnabled();   // 🔥 AUTO START HERE
        }
      }

      appState.current = nextState;
    });

    return () => sub.remove();

  }, []);

  return { requestTrackingPermission };
}