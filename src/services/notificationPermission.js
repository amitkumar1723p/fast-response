import { Platform } from 'react-native';
import {
  checkNotifications,
  requestNotifications,
  RESULTS,
} from 'react-native-permissions';

export const requestNotificationPermission = async () => {
  try {
    // ANDROID < 13
    if (Platform.OS === 'android' && Platform.Version < 33) {
      return true;
    }

    // ANDROID 13+
    if (Platform.OS === 'android') {
      const { status } = await checkNotifications();

      if (status === RESULTS.GRANTED) return true;

      const { status: reqStatus } = await requestNotifications([
        'alert',
        'sound',
        'badge',
      ]);

      return reqStatus === RESULTS.GRANTED;
    }

    // IOS
    if (Platform.OS === 'ios') {
      const { status } = await checkNotifications();

      if (status === RESULTS.GRANTED) return true;

      const { status: reqStatus } = await requestNotifications([
        'alert',
        'sound',
        'badge',
      ]);

      return reqStatus === RESULTS.GRANTED;
    }
  } catch (e) {
    console.log('Notification permission error:', e);
    return false;
  }
};
