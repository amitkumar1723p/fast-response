import React, { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from "react-native-reanimated";
import Icon from "react-native-vector-icons/Ionicons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { CommonActions } from "@react-navigation/native";

const CancelSuccessScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const scale = useSharedValue(0.6);
  const opacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const glowScale = useSharedValue(1);

  useEffect(() => {
    // Background fade
    opacity.value = withTiming(1, { duration: 300 });

    // Circle bounce
    scale.value = withSpring(1, {
      damping: 5,
      stiffness: 120,
    });

    // Glow pulse
    glowScale.value = withDelay(
      300,
      withSpring(1.15, { damping: 4 }, () => {
        glowScale.value = withSpring(1);
      })
    );

    // Text fade up
    textOpacity.value = withDelay(
      500,
      withTiming(1, { duration: 600 })
    );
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
    transform: [
      {
        translateY: textOpacity.value ? 0 : 20,
      },
    ],
  }));

  const goHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "home-tabs" }], // 🔥 replace with your main home route
      })
    );
  };

  return (
       
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#F5F6F5",
         
      }}
    >
      {/* Close Button */}
      <TouchableOpacity
        onPress={goHome}
        style={{
          position: "absolute",
           
          right: 20,
          backgroundColor: "#E5E7EB",
          height: 40,
          width: 40,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <Icon name="close" size={22} color="#111" />
      </TouchableOpacity>

      <View className="flex-1 items-center justify-center px-6">
        {/* Animated Success Circle */}
        <Animated.View
          style={circleStyle}
          className="items-center justify-center mb-10 border"
        >
          {/* Outer Glow */}
          <Animated.View
            style={glowStyle}
            className="absolute h-56 w-56 rounded-full bg-green-500/20"
          />

          {/* Inner Circle */}
          <View className="h-40 w-40 rounded-full bg-green-500 items-center justify-center shadow-lg">
            <Icon name="checkmark" size={55} color="#fff" />
          </View>
        </Animated.View>

        {/* Text Section */}
        <Animated.View style={textStyle} className="items-center px-2 border">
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
          paddingBottom: insets.bottom  ,
          paddingHorizontal: 24,
        }}
      >
        <TouchableOpacity
          onPress={goHome}
          activeOpacity={0.9}
          style={{
            backgroundColor: "#22C55E",
            paddingVertical: 18,
            borderRadius: 999,
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <Text className="font-heading text-lg text-black">
            Go to Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={goHome}
          activeOpacity={0.9}
          style={{
            backgroundColor: "#E5E7EB",
            paddingVertical: 18,
            borderRadius: 999,
            alignItems: "center",
          }}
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
