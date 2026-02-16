import { PermissionsAndroid, Platform, Alert, Linking } from "react-native";

export const checkAndRequestCameraPermission = async () => {

    if (Platform.OS !== "android") return true;

    try {

        const alreadyGranted = await PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.CAMERA
        );

        if (alreadyGranted) return true;

        const result = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA
        );


        console.log("Camera result:", result);

        if (result === PermissionsAndroid.RESULTS.GRANTED) {

            return true;
        }

        // 👇 First time denial (back press / deny)
        if (result === PermissionsAndroid.RESULTS.DENIED) {



            Alert.alert(
                "Camera Required",
                "Please allow camera access to capture photo or video."
            );

            return false;
        }

        // 👇 Only show settings if denied twice
        if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {


            Alert.alert(
                "Enable Camera Permission",
                "Please enable camera permission from app settings.",
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Open Settings", onPress: () => Linking.openSettings() }
                ]
            );


            return false;
        }

        return false;

    } catch (e) {
        console.log("Camera permission error:", e);
        return false;
    }
};
