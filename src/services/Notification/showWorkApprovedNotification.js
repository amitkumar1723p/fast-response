import notifee, {
    AndroidStyle,
    AndroidImportance,
    AndroidVisibility
} from "@notifee/react-native";

export default async function showWorkApprovedNotification(data, channelId) {

    try {

        /**
         * ============================================================
         * 🔥 CDN IMAGE (PRIMARY)
         * ============================================================
         */
        const cdnImage =
            data?.image ||
            "https://cdn-icons-png.flaticon.com/512/1995/1995574.png";

        /**
         * ============================================================
         * ✅ VALIDATE IMAGE URL
         * Background me HTTP / invalid URL crash karta hai
         * ============================================================
         */
        const hasValidImage =
            cdnImage &&
            typeof cdnImage === "string" &&
            cdnImage.startsWith("https");

        /**
         * ============================================================
         * 🔥 STYLE DECIDER
         * CDN load ho → BIGPICTURE
         * CDN fail → BIGTEXT (VECTOR FALLBACK)
         * ============================================================
         */
        const androidStyle = hasValidImage
            ? {
                type: AndroidStyle.BIGPICTURE,
                picture: cdnImage,
                title: "Work Approved",

                summary:
                    `🔧 Service: ${data?.service ?? "--"}\n` +
                    `👨‍🔧 Technician: ${data?.technicianName ?? "--"}\n` +
                    `🕐 ETA: ${data?.eta ?? "Calculating..."}`,
            }
            : {
                type: AndroidStyle.BIGTEXT,
                text:
                    `🔧 Service: ${data?.service ?? "--"}\n` +
                    `👨‍🔧 Technician: ${data?.technicianName ?? "--"}\n` +
                    `🕐 ETA: ${data?.eta ?? "Calculating..."}`,
            };

        /**
         * ============================================================
         * 🚀 DISPLAY NOTIFICATION
         * ============================================================
         */


        // Inclule Image Desing 
        await notifee.displayNotification({
            id: `work_approved_${data?.workId ?? Date.now()}`,

            title: "✅ Work Approved",
            body: `${data?.technicianName ?? "Technician"} is on the way`,

            android: {
                channelId,
                smallIcon: "ic_stat_notify",
                largeIcon: hasValidImage ? cdnImage : "ic_launcher_round",

                color: "#16a34a",

                // 👇👇👇 MOST IMPORTANT
                category: "call",
                colorized: true,
                // 👆👆👆

                importance: AndroidImportance.HIGH,
                visibility: AndroidVisibility.PUBLIC,

                style: androidStyle,

                timestamp: Date.now(),
                showTimestamp: true,

                progress: {
                    indeterminate: true,
                },

                actions: [
                    {
                        title: "Track Work",
                        icon: "track_icon",
                        pressAction: {
                            id: "track_technician",
                            launchActivity: "default",
                        },
                    },
                    {
                        title: "Call Now",
                        icon: "call_icon",
                        pressAction: {
                            id: "call_client",
                        },
                    },

                ],

                pressAction: {
                    id: "default",
                    launchActivity: "default",
                },

                data,
            },

            data,
        });

         // show Text Input
         await notifee.displayNotification({
                title: "👨‍🔧 Work Approved",
                body: "Technician has approved your service request",

                android: {
                    channelId,
                    smallIcon: "ic_launcher",
                    color: "#16a34a",

                    style: {
                        type: AndroidStyle.BIGTEXT,
                        text:
                            `Service: ${data.service}\n` +
                            `Technician: ${data.technicianName}\n` +
                            `ETA: ${data.eta}`
                    },

                    actions: [
                        {
                            title: "Track Technician",
                            pressAction: {
                                id: "track_technician",
                            },
                        },
                        {
                            title: "Call",
                            pressAction: {
                                id: "call_client",
                            },
                        },
                    ],
                },

                data,
            });




    } catch (error) {

        /**
         * ============================================================
         * ❌ IMAGE FAIL / BUILD FAIL
         * FINAL VECTOR FALLBACK
         * ============================================================
         */
        console.log("🚨 Notification Image Load Failed:", error);

        await notifee.displayNotification({
            title: "✅ Work Approved",
            body: `${data?.technicianName ?? "Technician"} is on the way`,

            android: {
                channelId,
                smallIcon: "ic_stat_notify",
                largeIcon: "ic_launcher_round",
                color: "#16a34a",

                style: {
                    type: AndroidStyle.BIGTEXT,
                    text:
                        `🔧 Service: ${data?.service ?? "--"}\n` +
                        `👨‍🔧 Technician: ${data?.technicianName ?? "--"}\n` +
                        `🕐 ETA: ${data?.eta ?? "Calculating..."}`,
                },

                pressAction: {
                    id: "default",
                    launchActivity: "default",
                },
            },
        });
    }
}



// ----------


// export default async function showWorkApprovedNotification(data, channelId) {


// }
// export function registerForegroundHandler() {

//     messaging().onMessage(async remoteMessage => {

//         const { data } = remoteMessage;
//         console.log(data, "data")
//         if (!data) return;

//         let channelId = "client_channel";

//         if (data.role === "TECHNICIAN") {
//             channelId = "technician_channel";
//         }

//         /**
//          * 🔥 WORK APPROVED TYPE CHECK
//          */
//         if (data.type === "WORK_APPROVED") {

            

//         }

//     });

// }