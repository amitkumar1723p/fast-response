import messaging from "@react-native-firebase/messaging";
import notifee ,{AndroidStyle} from "@notifee/react-native";

// export function registerBackgroundHandler() {

//   messaging().setBackgroundMessageHandler(async remoteMessage => {

//     const { data } = remoteMessage;
//     if (!data) return;

//     console.log("📩 Background FCM:", data);

//     /**
//      * 🔥 ROLE BASED CHANNEL SELECT
//      */
//     let channelId = "client_channel";

//     if (data.role === "TECHNICIAN") {
//       channelId = "technician_channel";
//     }

//     /**
//      * ============================================
//      * ✅ WORK APPROVED NOTIFICATION
//      * ============================================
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

//           pressAction: {
//             id: "default",
//           },
//         },

//         data,
//       });

//     }

//   });

// }import messaging from "@react-native-firebase/messaging";
import showWorkApprovedNotification from "./Notification/showWorkApprovedNotification";

export function registerBackgroundHandler() {

  messaging().setBackgroundMessageHandler(async (remoteMessage) => {

    const { data } = remoteMessage;
    if (!data) return;

    console.log("📩 Background FCM:", data);

    const channelId =
      data.role === "TECHNICIAN"
        ? "technician_channel"
        : "client_channel";

    if (data.type === "WORK_APPROVED") {

      // 🔥 SAME RICH DESIGN CALL
      await showWorkApprovedNotification(data, channelId);

    }

  });

}