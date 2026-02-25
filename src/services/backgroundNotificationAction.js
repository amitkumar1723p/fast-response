import notifee, { EventType } from "@notifee/react-native";
import { Linking } from "react-native";

/**
 * 🔥 BACKGROUND ACTION HANDLER
 * Phone lock / app closed
 */
notifee.onBackgroundEvent(async ({ type, detail }) => {

  const { pressAction, notification } = detail;
  const data = notification?.data;

  if (type === EventType.ACTION_PRESS) {

    switch (pressAction?.id) {

      case "track_work":
        // App open hoga automatically because launchActivity: default
        break;

      case "call_now":
        if (data?.phone) {
          await Linking.openURL(`tel:${data.phone}`);
        }
        break;
    }
  }
});