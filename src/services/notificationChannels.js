// import notifee from '@notifee/react-native';

// export default async function createChannels() {
//     await notifee.createChannel({
//         id: 'requests',
//         name: 'Connection Requests',
//         importance: notifee.AndroidImportance.HIGH,
//     });
// }

import notifee, { AndroidImportance } from "@notifee/react-native";

/**
 * 🔥 GLOBAL CHANNEL SETUP
 * App Start me ek hi baar call karo
 */

export async function createNotificationChannels() {

    /**
    * 👤 CLIENT CHANNEL
    * Technician → Client notification
    */
    await notifee.createChannel({
        id: "client_channel",
        name: "Client Notifications",
        importance: AndroidImportance.HIGH,
    });


    /**
       * 👨‍🔧 TECHNICIAN CHANNEL
       * Admin / Client → Technician notification
       */
    await notifee.createChannel({
        id: "technician_channel",
        name: "Technician Notifications",
        importance: AndroidImportance.HIGH,
    });
    
    await notifee.createChannel({
        id: "tracking",
        name: "Tracking",
        importance: AndroidImportance.HIGH,
    })



    console.log("✅ Notification Channels Created");
}
