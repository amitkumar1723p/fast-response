import 'react-native-gesture-handler'; // FIRST LINE
import 'react-native-reanimated'; // 👈 MUST BE HERE
import "./src/services/backgroundNotificationAction";
import { AppRegistry } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { Provider } from 'react-redux';

import App from './App';
import { name as appName } from './app.json';
import { store } from './src/redux/store';
import { createNotificationChannels } from './src/services/notificationChannels';
import { registerBackgroundHandler } from './src/services/backgroundHandler';
import notifee, { EventType } from "@notifee/react-native";
import { Linking } from "react-native";
/**
 * 🔥 NOTIFICATION IMPORTS
 */
 

/**
 * ✅ APP START HONE SE PEHLE REGISTER KARO
 * Background + Killed State ke liye
 */
registerBackgroundHandler();

/**
 * ✅ CHANNELS CREATE KARO
 */
createNotificationChannels();


  // Background notificaton handle 


notifee.onBackgroundEvent(async ({ type, detail }) => {

  const { pressAction, notification } = detail;
  const data = notification?.data;

  if (type === EventType.PRESS || type === EventType.ACTION_PRESS) {

    switch (pressAction?.id) {

      case "track_work":
      case "default":
        break;

      case "call_now":
        if (data?.phone) {
          await Linking.openURL(`tel:${data.phone}`);
        }
        break;
    }
  }
});

/**
 * 🔥 ROOT APP WRAPPER
 */
const Root = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <Provider store={store}>
        <BottomSheetModalProvider>
          <App />
        </BottomSheetModalProvider>
      </Provider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

AppRegistry.registerComponent(appName, () => Root);
