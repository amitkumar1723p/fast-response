import messaging from "@react-native-firebase/messaging";
import notifee from "@notifee/react-native";

export function registerBackgroundHandler() {

  messaging().setBackgroundMessageHandler(async remoteMessage => {

    const { data } = remoteMessage;
    if (!data) return;

    console.log("📩 Background FCM:", data);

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
        pressAction: {
          id: "default",
        },
      },
      data,
    });

  });

}
// await sendPush(
//   [techToken],
//   "New Message",
//   "Client sent a message",
//   {
//     role: "TECHNICIAN",  // 🔥 MUST
//     type: "CHAT",
//   }
// );