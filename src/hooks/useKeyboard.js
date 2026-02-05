// import { useEffect, useState } from "react";
// import { Keyboard, Platform } from "react-native";

// /**
//  * useKeyboard
//  * ----------------
//  * Returns:
//  * - keyboardHeight
//  * - isKeyboardVisible
//  *
//  * Works on:
//  * - Android
//  * - iOS
//  * - Modal
//  * - BottomSheet
//  */
// export const useKeyboard = () => {
//   const [keyboardHeight, setKeyboardHeight] = useState(0);
//   const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

//   useEffect(() => {
//     const showEvent =
//       Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
//     const hideEvent =
//       Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

//     const showSub = Keyboard.addListener(showEvent, (e) => {
//       setKeyboardHeight(e.endCoordinates?.height || 0);
//       setIsKeyboardVisible(true);
//     });

//     const hideSub = Keyboard.addListener(hideEvent, () => {
//       setKeyboardHeight(0);
//       setIsKeyboardVisible(false);
//     });

//     return () => {
//       showSub.remove();
//       hideSub.remove();
//             // 🔥 auto close keyboard when screen unmounts
//       Keyboard.dismiss();
//     };
//   }, []);

//   return {
//     keyboardHeight,
//     isKeyboardVisible,
//   };
// };

import { useEffect, useState } from "react";
import { Keyboard, Platform, Dimensions } from "react-native";

const MAX_KEYBOARD_HEIGHT = Math.round(Dimensions.get("window").height * 0.6);
// 🔒 keyboard kabhi screen ka 60% se zyada nahi hona chahiye

export const useKeyboard = () => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const onShow = (e) => {
      const rawHeight = e?.endCoordinates?.height || 0;

      // 🔥 HARDENING
      const safeHeight = Math.min(rawHeight, MAX_KEYBOARD_HEIGHT);

      setKeyboardHeight(safeHeight);
      setIsKeyboardVisible(true);
    };

    const onHide = () => {
      setKeyboardHeight(0);
      setIsKeyboardVisible(false);
    };

    const showSub = Keyboard.addListener(showEvent, onShow);
    const hideSub = Keyboard.addListener(hideEvent, onHide);

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return {
    keyboardHeight,
    isKeyboardVisible,
  };
};
