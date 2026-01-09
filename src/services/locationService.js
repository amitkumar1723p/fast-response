

import Geolocation from '@react-native-community/geolocation';
import { requestLocationPermission } from './permissions';

export const getCurrentLocation = async () => {
    const hasPermission = await requestLocationPermission();

    if (!hasPermission) {
        throw new Error('Location permission denied');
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
                console.log('Location error code:', error.code);
                console.log('Location error message:', error.message);
                reject(error);
            },
            {
                enableHighAccuracy: false,   // ✅ IMPORTANT
                timeout: 30000,              // ✅ increase
                maximumAge: 20000,
            }
        );
    });
};

