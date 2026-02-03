import { Platform, Alert, Linking } from "react-native";
import {
  check,
  requestMultiple,
  PERMISSIONS,
  RESULTS,
} from "react-native-permissions";

export const requestLocationPermission = async () => {
  const permission =
    Platform.OS === "android"
      ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
      : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

  try {
    let status = await check(permission);

    console.log("Initial:", status);

    // ✅ already granted
    if (status === RESULTS.GRANTED) return true;

    // ✅ ask popup (only works in DENIED)
    if (status === RESULTS.DENIED || status === RESULTS.LIMITED) {
      const result = await requestMultiple([permission]);
      status = result[permission];

      console.log("After request:", status);

      if (status === RESULTS.GRANTED) return true;
    }

    if (status === RESULTS.BLOCKED) {
      Alert.alert(
        "Location Permission Required",
        "Please enable location permission from Settings to use current location.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Open Settings",
            onPress: () => Linking.openSettings(),
          },
        ]
      );
    }
    // 🚫 BLOCKED or still denied


    return false;
  } catch (e) {
    console.log("Permission error:", e);
    return false;
  }
};
