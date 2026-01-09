import Geolocation from "react-native-geolocation-service";
import { PermissionsAndroid, Platform } from "react-native";

export const getCurrentLocation = async () => {
    if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            throw new Error("Location permission denied");
        }
    }

    return new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(
            (position) => {
                resolve(position);
            },
            (error) => {
                reject(error);
            },
            {
                enableHighAccuracy: false,
                timeout: 30000,
                maximumAge: 20000
            }
        );
    });
};
