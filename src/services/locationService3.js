
import { NativeModules } from "react-native";
import { requestLocationPermission } from "./permissions";
import Geolocation from "@react-native-community/geolocation";

const { GpsModule, CustomLocationModule } = NativeModules;

const sleep = ms => new Promise(res => setTimeout(res, ms));

export const getCurrentLocation = async () => {

  // =========================
  // 1️⃣ Permission check
  // =========================
  const hasPermission = await requestLocationPermission();
  if (!hasPermission) throw new Error("Location permission denied");

  // =========================
  // 2️⃣ GPS ensure ON
  // =========================
  let gpsEnabled = await GpsModule.isGpsEnabled();

  if (!gpsEnabled) {
    await GpsModule.enableGps();
  }

  // bhai: wait max 6 sec for GPS ON
  let wait = 6;
  while (wait--) {
    gpsEnabled = await GpsModule.isGpsEnabled();
    if (gpsEnabled) break;
    await sleep(1000);
  }

  if (!gpsEnabled) {
    throw new Error("GPS not enabled by user");
  }

 
// 3️⃣ Fetch location 🎯
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      position => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      error => {
        console.log("LOCATION ERROR 👉", error);
        reject(error);
      },
      {
        enableHighAccuracy: false,
        timeout: 60000,
        maximumAge: 0,
      }
    );
  });
 
};
