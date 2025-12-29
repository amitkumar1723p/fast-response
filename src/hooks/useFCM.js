import { useEffect } from 'react';
import messaging from '@react-native-firebase/messaging';
import axios from 'axios';

const API_BASE = 'https://fastresponse.onrender.com'; 

/**
 * FCM hook
 * @param {string|null} userId 
 */
export default function useFCM(userId = null) {
  useEffect(() => {
    // Request notification permission (iOS)
    const requestPermission = async () => {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        await getTokenAndSend();
      }
    };

    // Get FCM token and send to backend
    const getTokenAndSend = async () => {
      try {
        const fcmToken = await messaging().getToken();
        console.log('FCM Token:', fcmToken);

        await sendTokenToBackend(fcmToken, userId);
      } catch (err) {
        console.log('Error fetching FCM token:', err.message);
      }
    };

    // Send token to backend
    const sendTokenToBackend = async (token, userId) => {
      try {
        await axios.post(`${API_BASE}/save-fcm-token`, {
          fcmToken: token,
          userId: userId || null, // null if guest
        });
        console.log('FCM token sent to backend');
      } catch (err) {
        console.log('Error sending FCM token to backend:', err.message);
      }
    };

    const unsubscribe = messaging().onTokenRefresh(async (newToken) => {
      console.log('FCM Token refreshed:', newToken);
      await sendTokenToBackend(newToken, userId);
    });

    requestPermission();

    return unsubscribe;
  }, [userId]);
}
