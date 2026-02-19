import { Platform, Alert, Linking } from 'react-native';
import {
  checkNotifications,
  requestNotifications,
  RESULTS,
} from 'react-native-permissions';

/**
 * 🔥 ANDROID + IOS BOTH SUPPORTED
 * Production Ready Permission Handler
 */
export const requestNotificationPermission = async () => {
  try {

    /**
     * ✅ ANDROID < 13
     * Runtime permission ki zarurat nahi
     */
    if (Platform.OS === 'android' && Platform.Version < 33) {
      return true;
    }

    /**
     * 🔍 CHECK CURRENT STATUS
     */
    const { status } = await checkNotifications();

    /**
     * ✅ ALREADY GRANTED
     */
    if (status === RESULTS.GRANTED) {
      return true;
    }

    /**
     * ❌ PERMISSION BLOCKED (DON'T ASK AGAIN)
     * Popup dobara nahi dikhega
     * User ko settings bhejna padega
     */
    if (status === RESULTS.BLOCKED) {

      Alert.alert(
        "Enable Notifications",
        "Notification permission is blocked. Please enable it from settings.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Open Settings",
            onPress: () => Linking.openSettings(),
          },
        ]
      );

      return false;
    }

    /**
     * 🔥 REQUEST PERMISSION
     */
    const { status: reqStatus } = await requestNotifications([
      'alert',
      'sound',
      'badge',
    ]);

    /**
     * ✅ IOS PROVISIONAL SUPPORT
     * Silent notification allowed
     */
    if (
      reqStatus === RESULTS.GRANTED ||
      reqStatus === RESULTS.LIMITED // IOS case
    ) {
      return true;
    }

    return false;

  } catch (e) {
    console.log('Notification permission error:', e);
    return false;
  }
};
