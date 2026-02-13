import React, { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from "react-native-reanimated";
import Icon from "react-native-vector-icons/Ionicons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { CommonActions } from "@react-navigation/native";
import { resetAndNavigate } from "../../../navigation/navigationService";

const CancelSuccessScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const scale = useSharedValue(0.6);
  const opacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const glowScale = useSharedValue(1);

  useEffect(() => {
    // Fade in background
    opacity.value = withTiming(1, { duration: 400 });

    // Bounce in circle
    scale.value = withSpring(1, {
      damping: 6,
      stiffness: 120,
    });

    // Continuous glow pulse 🔥
    glowScale.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, // infinite
      true
    );

    // Text fade up
    textOpacity.value = withTiming(1, { duration: 700 });
  }, []);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textOpacity.value ? 0 : 20 }],
  }));

const goHome = () => {
  resetAndNavigate("MainTabs", {
    screen: "HomeTab",
  });
};
const goCategories = () => {
  resetAndNavigate("MainTabs", {
    screen: "Categories",
  });
};
useEffect(() => {
  return () => {
    resetAndNavigate("MainTabs", {
      screen: "HomeTab",
    });
  };
}, []);

  return (
    <SafeAreaView className="flex-1 bg-[#F5F6F5]">

      {/* ✅ FIXED CROSS BUTTON */}
      <TouchableOpacity
        onPress={goHome}
        style={{
          position: "absolute",
          top: insets.top + 10,
          right: 20,
          backgroundColor: "#E5E7EB",
          height: 42,
          width: 42,
          borderRadius: 21,
          alignItems: "center",
          justifyContent: "center",
          zIndex: 50,
        }}
      >
        <Icon name="close" size={22} color="#111" />
      </TouchableOpacity>

      <View className="flex-1 items-center justify-evenly  px-6 " >

        {/* Success Circle Wrapper */}
        <View className="items-center justify-center mb-12">

          {/* 🔥 Glow Behind (zIndex low) */}
          <Animated.View
            style={[glowStyle]}
            className="absolute h-60 w-60 rounded-full bg-green-500/20"
          />

          {/* Main Circle */}
          <Animated.View
            style={circleStyle}
            className="h-40 w-40 rounded-full bg-green-500 items-center justify-center shadow-lg"
          >
            <Icon name="checkmark" size={55} color="#fff" />
          </Animated.View>

        </View>

        {/* Text Section */}
        <Animated.View style={textStyle} className="items-center px-4">
          <Text className="text-3xl font-heading text-black mb-4">
            Booking Cancelled
          </Text>

          <Text className="text-center text-base font-body text-gray-600 leading-6">
            Your booking{" "}
            <Text className="font-heading text-black">
              REQ-2026-14385
            </Text>{" "}
            has been successfully cancelled.
          </Text>

          <Text className="text-center text-sm text-gray-500 mt-3 leading-5">
            Need the service later? You can book again anytime.
            We’re always ready to help you 🚀
          </Text>
        </Animated.View>
      </View>

      {/* Bottom Buttons */}
      <View
        style={{
          paddingBottom: insets.bottom + 10,
          paddingHorizontal: 24,
        }}
      >
        <TouchableOpacity
          onPress={goHome}
          activeOpacity={0.9}
          className="bg-green-500 py-5 rounded-full items-center mb-4"
        >
          <Text className="font-heading text-lg text-black">
            Go to Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
         onPress={goCategories}
          activeOpacity={0.9}
          className="bg-gray-200 py-5 rounded-full items-center"
        >
          <Text className="font-heading text-lg text-black">
            Book Again
          </Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

export default CancelSuccessScreen;
