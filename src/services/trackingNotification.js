import notifee, {
  AndroidImportance,
  AndroidCategory,
} from "@notifee/react-native";

export async function startTrackingNotification(job) {

  await notifee.registerForegroundService(() => {

    return new Promise(async () => {

      await notifee.displayNotification({
        title: `🚀 ${job.serviceName}`,
        body: job.address,

        android: {
          channelId: "tracking",

          importance: AndroidImportance.HIGH,

          category: AndroidCategory.NAVIGATION, // 🔥 GOOGLE MAPS TYPE

          asForegroundService: true,            // 🔥 SPOTIFY TYPE

          ongoing: true,

          pressAction: {
            id: "default",
          },
        },
      });

    });

  });

}