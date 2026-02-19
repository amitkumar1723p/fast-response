 

import messaging from "@react-native-firebase/messaging";
import notifee from "@notifee/react-native";

export function registerForegroundHandler() {

  messaging().onMessage(async remoteMessage => {

    const { data } = remoteMessage;
    if (!data) return;

    /**
     * 🔥 ROLE BASED CHANNEL SELECT
     */
    let channelId = "client_channel";

    if (data.role === "TECHNICIAN") {
      channelId = "technician_channel";
    }

    await notifee.displayNotification({
      title: data.title,
      body: data.body,
      android: {
        channelId,
        smallIcon: "ic_launcher",
      },
      data,
    });

  });

}

