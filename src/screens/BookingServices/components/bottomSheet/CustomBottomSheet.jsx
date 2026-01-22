
import {
  View,
  Text,
  Modal,
  Animated,
  PanResponder,
  ScrollView,
  TouchableWithoutFeedback,
  Dimensions,
  Keyboard, Platform, KeyboardAvoidingView, BackHandler,
  Easing
} from "react-native";

import {
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useState,
} from "react";

const SCREEN_HEIGHT = Dimensions.get("window").height;

const CustomBottomSheet = forwardRef(
  (
    {
      children,
      visible,
      onClose,
      sheetheading,
      showHeader = true,       // ✅ NEW (default ON)
      heightPercent = 0.7,     // ✅ NEW (default SAME AS OLD)
       sheetBg ='bg-white'
    },
    ref
  ) => {

    const MAX_HEIGHT = SCREEN_HEIGHT * heightPercent;
    // const SHEET_HEIGHT = SCREEN_HEIGHT * heightPercent;
const [keyboardHeight, setKeyboardHeight] = useState(0);
const SHEET_HEIGHT =
  keyboardHeight > 0
    ? MAX_HEIGHT - keyboardHeight + 20
    : MAX_HEIGHT;

    
    const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current;





useEffect(() => {
  const showSub = Keyboard.addListener("keyboardDidShow", e => {
    setKeyboardHeight(e.endCoordinates.height);
  });

  const hideSub = Keyboard.addListener("keyboardDidHide", () => {
    setKeyboardHeight(0);
  });

  return () => {
    showSub.remove();
    hideSub.remove();
  };
}, []);





    // 🔥 OPEN
    useEffect(() => {
      if (visible) {
      Animated.timing(translateY, {
  toValue: 0,
  duration: 300,
  easing: Easing.out(Easing.cubic),
  useNativeDriver: true,
}).start();
      }
    }, [visible]);


    // 🔥 CLOSE
    const closeSheet = () => {
      Animated.timing(translateY, {
        toValue: SHEET_HEIGHT,
        duration: 250,
        useNativeDriver: true,
      }).start(() => {
        onClose?.();
      });
    };

    useImperativeHandle(ref, () => ({
      close: closeSheet,
    }));

    // 🔥 PAN
    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, g) => g.dy > 10,
        onPanResponderMove: (_, g) => {
          if (g.dy > 0) translateY.setValue(g.dy);
        },
        onPanResponderRelease: (_, g) => {
          if (g.dy > 60) {
            closeSheet();
          } else {
            Animated.spring(translateY, {
              toValue: 0,
              useNativeDriver: true,
            }).start();
          }
        },
      })
    ).current;

useEffect(() => {
  if (!visible) {
    translateY.setValue(SHEET_HEIGHT);
    return;
  }

  Animated.timing(translateY, {
    toValue: 0,
    duration: 250,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  }).start();
}, [visible, SHEET_HEIGHT]);
    return (
      <Modal
        transparent
        visible={visible}
        animationType="none"
        onRequestClose={() => {
          if (Keyboard.isVisible()) {
            Keyboard.dismiss();   // 👈 sirf keyboard band
            return;
          }
          closeSheet();           // 👈 next press pe sheet band
        }}
      >
        <View className="flex-1 justify-end">
          {/* BACKDROP */}
          <TouchableWithoutFeedback onPress={closeSheet}>
            <View className="absolute inset-0 bg-black/40" />
          </TouchableWithoutFeedback>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >


            <Animated.View
              style={{
                height: SHEET_HEIGHT,
                transform: [{ translateY }],
              }}
              className= {`rounded-t-3xl  ${sheetBg}`}
            >
              {/* 🔥 HEADER (OPTIONAL) */}
              {showHeader && (
                <View {...panResponder.panHandlers}>
                  <View className="items-center py-2">
                    <View className="w-12 h-1 bg-gray-300 rounded-full" />
                  </View>

                  {sheetheading && (
                    <Text className="px-4 mb-2 font-heading">
                      {sheetheading}
                    </Text>
                  )}
                </View>
              )}

              {/* CONTENT */}
              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ paddingBottom:  20,
 }}
              >
                {children}
              </ScrollView>
            </Animated.View>
          </KeyboardAvoidingView>

        </View>
      </Modal>
    );
  }
);

export default CustomBottomSheet;
