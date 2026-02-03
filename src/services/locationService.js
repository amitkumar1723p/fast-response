 

import { Alert, NativeModules } from "react-native";
import { requestLocationPermission } from "./permissions";

const { GpsModule, CustomLocationModule } = NativeModules;

const sleep = ms => new Promise(res => setTimeout(res, ms));

export const getCurrentLocation = async () => {

  // 1️⃣ Permission

   
  const hasPermission = await requestLocationPermission();
  
  if (!hasPermission) {
    throw new Error("Location permission denied");
  }

  // 2️⃣ Ensure GPS ON
  let gpsEnabled = await GpsModule.isGpsEnabled();

  if (!gpsEnabled) {
    await GpsModule.enableGps();
  }

  for (let i = 0; i < 6; i++) {
    gpsEnabled = await GpsModule.isGpsEnabled();
    if (gpsEnabled) break;
    await sleep(1000);
  }

  if (!gpsEnabled) {
    throw new Error("GPS not enabled by user");
  }

  // 3️⃣ Native location
  let location;
  try {
    location = await CustomLocationModule.getCurrentLocation();
  } catch (e) {
       
    console.log("❌ Native location error:", e);
    throw e;
  }

  if (!location || location.accuracy > 1000) {
    throw new Error("Invalid location received");
  }

  return location; // { latitude, longitude, accuracy }
};
