

import messaging from "@react-native-firebase/messaging";
import notifee, { AndroidStyle } from "@notifee/react-native";
import showWorkApprovedNotification from  './Notification/showWorkApprovedNotification'
// export function registerForegroundHandler() {

//   messaging().onMessage(async remoteMessage => {

//     const { data } = remoteMessage;
//       console.log(data ,"data")
//     if (!data) return;

//     let channelId = "client_channel";

//     if (data.role === "TECHNICIAN") {
//       channelId = "technician_channel";
//     }

//     /**
//      * 🔥 WORK APPROVED TYPE CHECK
//      */
//     if (data.type === "WORK_APPROVED") {

//       await notifee.displayNotification({
//         title: "👨‍🔧 Work Approved",
//         body: "Technician has approved your service request",

//         android: {
//           channelId,
//           smallIcon: "ic_launcher",
//           color: "#16a34a",

//           style: {
//             type: AndroidStyle.BIGTEXT ,
//             text:
//               `Service: ${data.service}\n` +
//               `Technician: ${data.technicianName}\n` +
//               `ETA: ${data.eta}`
//           },

//           actions: [
//             {
//               title: "Track Technician",
//               pressAction: {
//                 id: "track_technician",
//               },
//             },
//             {
//               title: "Call",
//               pressAction: {
//                 id: "call_client",
//               },
//             },
//           ],
//         },

//         data,
//       });

//     }

//   });

// }


export function registerForegroundHandler() {
  messaging().onMessage(async (remoteMessage) => {
    const { data } = remoteMessage;

    console.log("📩 FCM Foreground message:", JSON.stringify(data, null, 2));

    if (!data) return;

    // Determine channel by role
    const channelId =
      data.role === "TECHNICIAN" ? "technician_channel" : "client_channel";
  console.log(data ,"data")
    // Route to correct notification builder by type
    switch (data.type) {

      case "WORK_APPROVED":
        await showWorkApprovedNotification(data, channelId);
        break;

      // case "DISPATCH":
      //   await showDispatchNotification(data, channelId);
      //   break;

      // case "INPROGRESS":
      //   await showInProgressNotification(data, channelId);
      //   break;

      // case "COMPLETE":
      //   await showCompletedNotification(data, channelId);
      //   break;

      default:
        console.warn("⚠️ Unknown notification type:", data.type);
        break;
    }
  });
}