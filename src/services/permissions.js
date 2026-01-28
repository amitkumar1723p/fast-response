 
import {  Platform, Alert, Linking } from "react-native";
import {
    check,
    request,
    PERMISSIONS,
    RESULTS,
} from 'react-native-permissions';

export const requestLocationPermission = async () => {
    try {
        let permission;

        if (Platform.OS === 'android') {
            permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
        } else {
            permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
        }

        const result = await check(permission);

        switch (result) {
            case RESULTS.GRANTED:
                return true;

            case RESULTS.DENIED:
                const requestResult = await request(permission);
                return requestResult === RESULTS.GRANTED;

            case RESULTS.BLOCKED:
                 Alert.alert(
        "Permission Blocked",
        "Please enable location permission from Settings",
        [
            { text: "Cancel", style: "cancel" },
            { text: "Open Settings", onPress: Linking.openSettings() },
        ]
    );
                return false;

            default:
                return false;
        }
    } catch (error) {
        console.log('Permission error:', error);
        return false;
    }
};
