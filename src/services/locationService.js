

 import Geolocation from "react-native-geolocation-service";
// import { requestLocationPermission } from './permissions';
// import { Alert, Linking } from "react-native";

// export const getCurrentLocation = async () => {
//     const hasPermission = await requestLocationPermission();

//     if (!hasPermission) {
//               Alert.alert('Location permission denied')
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
//             (err) => {
//                 // ❌ GPS / location services OFF
//                 if (err.code === 2) {
//                     Alert.alert(
//                         "Location Disabled",
//                         "Please enable Location Services to share live location",
//                         [
//                             { text: "Cancel", style: "cancel" },
//                             { text: "Enable", onPress: () => Linking.openSettings() },
//                         ]
//                     );
//                 }
//                 reject(err);
//             },
//             {
//                 enableHighAccuracy: true,
//                 timeout: 15000,
//                 maximumAge: 2000,
//             }
//         );
//     });
// };
 import { requestLocationPermission } from './permissions';
 import { Alert, Linking } from "react-native";
export const getCurrentLocation = async () => {
  const hasPermission = await requestLocationPermission();

  if (!hasPermission) {
    Alert.alert(
      "Permission Required",
      "Please allow location permission to continue"
    );
    return null; // ⛔ STOP HERE
  }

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
        // 📍 GPS OFF
        if (error.code === 2) {
          Alert.alert(
            "Location Disabled",
            "Please enable Location Services",
            [
              { text: "Cancel", style: "cancel" },
              { text: "Enable", onPress: () => Linking.openSettings() },
            ]
          );
        }
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 2000,
      }
    );
  });
};


