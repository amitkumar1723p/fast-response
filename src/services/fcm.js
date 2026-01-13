import messaging from "@react-native-firebase/messaging";

export default async function getFcmToken() {
    const authStatus = await messaging().requestPermission();
    const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (!enabled) return null;

    const token = await messaging().getToken();
    console.log("🔥 FCM TOKEN:", token);

    return token;
}



