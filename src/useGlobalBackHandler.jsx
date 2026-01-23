import { useEffect } from "react";
import { BackHandler, Alert } from "react-native";
import { navigationRef } from "./navigation/navigationService";

export default function useGlobalBackHandler() {
  useEffect(() => {
    const onBackPress = () => {
      if (!navigationRef.isReady()) return false;

      const route = navigationRef.getCurrentRoute()?.name;

      // ✅ If stack me back possible hai → goBack()
      if (navigationRef.canGoBack()) {
        navigationRef.goBack();
        return true;
      }

      // ✅ Root screens list (only these screens can exit app)
      const rootScreens = ["HomeTab", "welcome", "login", "MainTabs"];

      if (rootScreens.includes(route)) {
        Alert.alert("Exit App", "Do you want to exit?", [
          { text: "Cancel", style: "cancel" },
          { text: "Exit", onPress: () => BackHandler.exitApp() },
        ]);
        return true;
      }

      return false;
    };

    const sub = BackHandler.addEventListener("hardwareBackPress", onBackPress);
    return () => sub.remove();
  }, []);
}
