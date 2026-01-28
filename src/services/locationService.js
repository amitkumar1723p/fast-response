

// import Geolocation from '@react-native-community/geolocation';
// import { requestLocationPermission } from './permissions';

// export const getCurrentLocation = async () => {
//     const hasPermission = await requestLocationPermission();

//     if (!hasPermission) {
//         throw new Error('Location permission denied');
//     }
    

//     return new Promise((resolve, reject) => {
//         Geolocation.getCurrentPosition(
//             position => {
//                 resolve({
//                     latitude: position.coords.latitude,
//                     longitude: position.coords.longitude,
//                     accuracy: position.coords.accuracy,
//                 });
//             },
//             error => {
//                 console.log('Location error code:', error.code);
//                 console.log('Location error message:', error.message);
//                 reject(error);
//             },
//             {
//                 enableHighAccuracy: true,   // ✅ IMPORTANT
//                 timeout: 30000,              // ✅ increase
//                 maximumAge: 20000,
//             }
//         );
//     });
// };


  // new code enable js   gps popup 
  

// import Geolocation from '@react-native-community/geolocation';
// import { requestLocationPermission } from './permissions';
// import { ensureGpsEnabled } from './gpsService';

// export const getCurrentLocation = async () => {

//   // 1️⃣ Permission check
//   const hasPermission = await requestLocationPermission();
//   if (!hasPermission) {
//     throw new Error("Location permission denied");
//   }

//   // 2️⃣ Ensure GPS is ON ✅
//   await ensureGpsEnabled();

//   // 3️⃣ Fetch location 🎯
//   return new Promise((resolve, reject) => {
//     Geolocation.getCurrentPosition(
//       position => {
//         resolve({
//           latitude: position.coords.latitude,
//           longitude: position.coords.longitude,
//           accuracy: position.coords.accuracy,
//         });
//       },
//       error => {
//         console.log("LOCATION ERROR 👉", error);
//         reject(error);
//       },
//       {
//         enableHighAccuracy: false,
//         timeout: 60000,
//         maximumAge: 0,
//       }
//     );
//   });
// };


// import Geolocation from '@react-native-community/geolocation';
// import { requestLocationPermission } from './permissions';
// import { ensureGpsEnabled } from './gpsService';

// export const getExactLocation = async () => {

//   // 1️⃣ Permission
//   const hasPermission = await requestLocationPermission();
//   if (!hasPermission) throw new Error("Permission denied");

//   // 2️⃣ GPS ON
//   await ensureGpsEnabled();

//   return new Promise((resolve, reject) => {
//     let bestLocation = null;
//     let watchId = null;

//     watchId = Geolocation.watchPosition(
//       position => {
//         const { latitude, longitude, accuracy } = position.coords;

//         console.log("📡 accuracy:", accuracy);

//         // ✅ Save best location
//         if (!bestLocation || accuracy < bestLocation.accuracy) {
//           bestLocation = { latitude, longitude, accuracy };
//         }

//         // 🎯 Condition: accuracy less than 20 meters (exact)
//         if (accuracy <= 20) {
//           Geolocation.clearWatch(watchId);
//           resolve(bestLocation);
//         }
//       },
//       error => {
//         Geolocation.clearWatch(watchId);
//         reject(error);
//       },
//       {
//         enableHighAccuracy: true,
//         distanceFilter: 0,
//         interval: 1000,
//         fastestInterval: 500,
//       }
//     );

//     // ⏱️ fallback timeout (UrbanClap logic)
//     setTimeout(() => {
//       if (bestLocation) {
//         Geolocation.clearWatch(watchId);
//         resolve(bestLocation);
//       } else {
//         reject(new Error("Location not found"));
//       }
//     }, 20000); // 20 sec
//   });
// };


// import { NativeModules } from "react-native";
// import { requestLocationPermission } from "./permissions";

// const { GpsModule, CustomLocationModule } = NativeModules;

// const sleep = ms => new Promise(res => setTimeout(res, ms));

// export const getCurrentLocation = async () => {

//   // =========================
//   // 1️⃣ Permission check
//   // =========================
//   const hasPermission = await requestLocationPermission();
//   if (!hasPermission) throw new Error("Location permission denied");

//   // =========================
//   // 2️⃣ GPS ensure ON
//   // =========================
//   let gpsEnabled = await GpsModule.isGpsEnabled();

//   if (!gpsEnabled) {
//     await GpsModule.enableGps();
//   }

//   // bhai: wait max 6 sec for GPS ON
//   let wait = 6;
//   while (wait--) {
//     gpsEnabled = await GpsModule.isGpsEnabled();
//     if (gpsEnabled) break;
//     await sleep(1000);
//   }

//   if (!gpsEnabled) {
//     throw new Error("GPS not enabled by user");
//   }

//   // =========================
//   // 3️⃣ Call PRO native module 🎯
//   // =========================
//   const location = await CustomLocationModule.getCurrentLocation();

//   return location; // { latitude, longitude, accuracy }
// };

import { NativeModules } from "react-native";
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
