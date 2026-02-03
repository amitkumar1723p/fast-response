import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";

/**
 * useKeyboard
 * ----------------
 * Returns:
 * - keyboardHeight
 * - isKeyboardVisible
 *
 * Works on:
 * - Android
 * - iOS
 * - Modal
 * - BottomSheet
 */
export const useKeyboard = () => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates?.height || 0);
      setIsKeyboardVisible(true);
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
      setIsKeyboardVisible(false);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
            // 🔥 auto close keyboard when screen unmounts
      Keyboard.dismiss();
    };
  }, []);

  return {
    keyboardHeight,
    isKeyboardVisible,
  };
};
