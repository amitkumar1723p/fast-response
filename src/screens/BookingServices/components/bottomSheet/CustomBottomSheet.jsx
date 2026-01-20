import {
  View,
  Text,
  Modal,
  Animated,
  PanResponder,
  ScrollView,
  TouchableWithoutFeedback,
  Dimensions,
} from "react-native";
import { useRef, useEffect } from "react";
import ProfessionalSheetCard from "./ProfessionalSheetCard";

const SCREEN_HEIGHT = Dimensions.get("window").height;
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.7;

export default function CustomBottomSheet({ visible, onClose }) {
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

  // 🔥 CLOSE WITH ANIMATION
  const closeSheet = () => {
    Animated.timing(translateY, {
      toValue: SHEET_HEIGHT,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };

  // 🔥 PAN GESTURE
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => g.dy > 5,
      onPanResponderMove: (_, g) => {
        if (g.dy > 0) translateY.setValue(g.dy);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > 120) {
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

  if (!visible) return null;

  return (
    <Modal transparent visible animationType="none">
      <View className="flex-1 justify-end">
        
        {/* 🔥 BACKGROUND TAP CLOSE */}
        <TouchableWithoutFeedback onPress={closeSheet}>
          <View className="absolute inset-0 bg-black/40" />
        </TouchableWithoutFeedback>

        <Animated.View
          {...panResponder.panHandlers}
          style={{
            transform: [{ translateY }],
            height: SHEET_HEIGHT,
          }}
          className="bg-white rounded-t-3xl"
        >
          {/* HANDLE */}
          <View className="items-center py-2">
            <View className="w-12 h-1 bg-gray-300 rounded-full" />
          </View>

          <Text className="font-heading px-4 mb-2">
            Best professional for your slot
          </Text>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            {[1, 2, 3, 4, 5, 6 ,7,8,9,19,33,3,33,3,3,].map((_, i) => (
              <ProfessionalSheetCard key={i} />
            ))}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}
