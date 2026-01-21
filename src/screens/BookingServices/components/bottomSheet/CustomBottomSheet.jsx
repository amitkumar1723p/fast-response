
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
    },
    ref
  ) => {
    const SHEET_HEIGHT = SCREEN_HEIGHT * heightPercent;
    const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current;

    // 🔥 OPEN
    useEffect(() => {
      if (visible) {
        Animated.spring(translateY, {
          toValue: 0,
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
              className="bg-white rounded-t-3xl"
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
                contentContainerStyle={{ paddingBottom: 20 }}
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
