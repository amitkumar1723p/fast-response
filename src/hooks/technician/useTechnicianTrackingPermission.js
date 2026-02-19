// import { useCallback } from "react";
// import { PermissionsAndroid, Alert, Linking, Platform } from "react-native";

// export default function useTechnicianTrackingPermission() {

//   const openSettings = () => Linking.openSettings();

//   const requestTrackingPermission = useCallback(async () => {

//     if (Platform.OS !== "android") return true;

//     try {

//       //////////////////////////////////////////////////////
//       // STEP 1 — FOREGROUND LOCATION
//       //////////////////////////////////////////////////////

//       const fg = await PermissionsAndroid.requestMultiple([
//         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//         PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
//       ]);
//         console.log(fg ,"fg")

//       const fineGranted =
//         fg[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] === "granted";
//   console.log(fineGranted ,"fineGranted")
//       if (!fineGranted) {
//         Alert.alert(
//           "Location Permission Needed",
//           "Please allow location permission to start live tracking.",
//           [{ text: "Open Settings", onPress: openSettings }]
//         );
//         return false;
//       }

//       //////////////////////////////////////////////////////
//       // STEP 2 — BACKGROUND LOCATION
//       //////////////////////////////////////////////////////

//       const bg = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
//       );
//        console.log(bg)

//       if (bg === PermissionsAndroid.RESULTS.GRANTED) {
//         return true;
//       }

//       //////////////////////////////////////////////////////
//       // NEVER ASK AGAIN OR DENIED
//       //////////////////////////////////////////////////////

//       Alert.alert(
//         "Background Location Required",
//         "To enable live technician tracking, please select 'Allow all the time' in Location permission settings.\n\nSteps:\n1. Tap Location\n2. Select 'Allow all the time'\n3. Return to app",
//         [{ text: "Open Settings", onPress: openSettings }]
//       );

//       return false;

//     } catch (e) {
//       console.log("Tracking Permission Error:", e);
//       return false;
//     }

//   }, []);

//   return { requestTrackingPermission };
// }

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

      const fineGranted =
        fg[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] ===
        PermissionsAndroid.RESULTS.GRANTED;

      if (!fineGranted) {
        Alert.alert(
          "Location Permission Needed",
          "Please allow location permission to start live tracking.",
          [{ text: "Open Settings", onPress: openSettings }]
        );
        return false;
      }

      //////////////////////////////////////////////////////
      // STEP 2 — CHECK BACKGROUND ALREADY GRANTED?
      //////////////////////////////////////////////////////

      const alreadyGranted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
      );

      if (alreadyGranted) {
        console.log("✅ Background Location Already Granted");
        return true;
      }

      //////////////////////////////////////////////////////
      // STEP 3 — ASK USER TO ENABLE MANUALLY
      //////////////////////////////////////////////////////

      return new Promise((resolve) => {

        Alert.alert(
          "Enable Background Location",
          "To enable live technician tracking even when app is closed:\n\n1. Tap 'Open Settings'\n2. Go to Location Permission\n3. Select 'Allow all the time'\n4. Come back to the app",
          [
            {
              text: "Cancel",
              onPress: () => resolve(false),
              style: "cancel"
            },
            {
              text: "Open Settings",
              onPress: async () => {

                await Linking.openSettings();

                // Wait 5 sec for user to return
                setTimeout(async () => {

                  const bgGranted = await PermissionsAndroid.check(
                    PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
                  );

                  console.log("BG GRANTED:", bgGranted);

                  resolve(bgGranted);

                }, 5000);
              }
            }
          ]
        );
      });

    } catch (e) {
      console.log("Tracking Permission Error:", e);
      return false;
    }

  }, []);

  return { requestTrackingPermission };
}
