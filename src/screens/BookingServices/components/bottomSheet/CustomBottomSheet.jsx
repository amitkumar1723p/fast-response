import {
  View,
  Text,
  Modal,
  Animated,
  PanResponder,
  ScrollView,
  TouchableWithoutFeedback,
  Dimensions,
  Keyboard,
  Platform,
  Easing,
  StatusBar,
  TouchableOpacity,
  Alert,
} from "react-native";

import {
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import Ionicons from "react-native-vector-icons/Ionicons";
const SCREEN_HEIGHT = Dimensions.get("window").height;
import { useSafeAreaInsets } from "react-native-safe-area-context";
const STATUS_BAR_HEIGHT =
  Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0;

const SAFE_TOP_OFFSET =
  Platform.OS === "android" ? STATUS_BAR_HEIGHT * 2 : 0;

const CustomBottomSheet = forwardRef(
  (
    {
      children,
      visible,
      onClose,
      sheetheading,
      showHeader = true,
      heightPercent = 0.7,
      sheetBg = "bg-white",
    },
    ref
  ) => {
    /* ================= SAFE HEIGHT ================= */
    const SAFE_HEIGHT = SCREEN_HEIGHT - SAFE_TOP_OFFSET;
    const SHEET_HEIGHT = SAFE_HEIGHT * heightPercent;

    const translateY = useRef(
      new Animated.Value(SHEET_HEIGHT)
    ).current;

    /* ================= OPEN ================= */
    useEffect(() => {
      if (visible) {
        Animated.timing(translateY, {
          toValue: SAFE_TOP_OFFSET, // 🔥 KEY FIX
          duration: 280,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }).start();
      }
    }, [visible]);

    /* ================= CLOSE ================= */
    const closeSheet = () => {
      Animated.timing(translateY, {
        toValue: SHEET_HEIGHT,
        duration: 220,
        useNativeDriver: true,
      }).start(() => {
        onClose?.();
      });
    };

    useImperativeHandle(ref, () => ({
      close: closeSheet,
    }));

    /* ================= PAN ================= */
    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, g) => g.dy > 10,
        onPanResponderMove: (_, g) => {
          if (g.dy > 0) {
            translateY.setValue(g.dy + SAFE_TOP_OFFSET);
          }
        },
        onPanResponderRelease: (_, g) => {
          if (g.dy > 80) {
            closeSheet();
          } else {
            Animated.spring(translateY, {
              toValue: SAFE_TOP_OFFSET,
              useNativeDriver: true,
            }).start();
          }
        },
      })
    ).current;

    const insets = useSafeAreaInsets();

    return (
      <Modal
        transparent
        visible={visible}
        animationType="none"
        onRequestClose={() => {
          if (Keyboard.isVisible()) {
            Keyboard.dismiss();
            return;
          }
          closeSheet();
        }}
      >
        <View className="flex-1 relative">
          {/* BACKDROP */}
          <TouchableWithoutFeedback onPress={closeSheet}>
            <View className="absolute inset-0 bg-black/40" />
          </TouchableWithoutFeedback>

          {/* SHEET */}
          <Animated.View
            style={{
              height: SHEET_HEIGHT,
              transform: [{ translateY }],
            }}
            className={`absolute bottom-0 left-0 right-0 rounded-t-3xl ${sheetBg}`}
          >
            {/* HEADER */}
            {showHeader && (
              <View {...panResponder.panHandlers} >
                <View className="items-center py-2">
                  <View className="w-12 h-1 bg-gray-300 rounded-full" />

                </View>

                {
                  sheetheading && <Text className="px-4 mb-2 font-heading">{sheetheading}</Text>
                }


              </View>
            )}
          <TouchableOpacity
      onPress={closeSheet}
      activeOpacity={0.7}
      style={{
        position: "absolute",
        top: 8,
        right: 12,
        zIndex: 10,
      }}
      hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
    >
      <Ionicons name="close" size={24} color="#374151" />
    </TouchableOpacity>
            {/* CONTENT */}
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingBottom:
                  (Platform.OS === "android" ? 60 : 20) + insets.bottom,
              }}

            >
              {typeof children === "function"
                ? children({ sheetHeight: SHEET_HEIGHT })
                : children}
            </ScrollView>
          </Animated.View>
        </View>
      </Modal>
    );
  }
);

export default CustomBottomSheet;
