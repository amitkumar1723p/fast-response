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

const CancelSuccessScreen = ({ navigation }) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 6 });
    opacity.value = withTiming(1, { duration: 400 });
    textOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));
  }, []);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [
      {
        translateY: textOpacity.value ? 0 : 20,
      },
    ],
  }));

  return (
    <View className="flex-1 bg-[#F5F6F5] items-center justify-center px-6">

      {/* Close Button */}
      <TouchableOpacity className="absolute top-14 right-6 bg-gray-200 h-10 w-10 rounded-full items-center justify-center">
        <Icon name="close" size={22} color="#111" />
      </TouchableOpacity>

      {/* Animated Success Circle */}
      <Animated.View style={circleStyle} className="items-center justify-center mb-10">

        {/* Outer Glow */}
        <View className="absolute h-56 w-56 rounded-full bg-green-500/20" />

        {/* Inner Circle */}
        <View className="h-40 w-40 rounded-full bg-green-500 items-center justify-center shadow-lg">
          <Icon name="checkmark" size={55} color="#fff" />
        </View>

      </Animated.View>

      {/* Text Section */}
      <Animated.View style={textStyle} className="items-center px-2">
        <Text className="text-3xl font-heading text-black mb-4">
          Booking Cancelled
        </Text>

        <Text className="text-center text-base font-body text-gray-600 leading-6">
          Your booking{" "}
          <Text className="font-heading text-black">
            REQ-2026-14385
          </Text>{" "}
          has been successfully cancelled. Any refund applicable will be
          processed within{" "}
          <Text className="font-heading text-black">
            3-5 business days
          </Text>.
        </Text>
      </Animated.View>

      {/* Bottom Buttons */}
      <View className="absolute bottom-10 w-full px-6">

        <TouchableOpacity className="bg-green-500 py-5 rounded-full items-center mb-4">
          <Text className="font-heading text-lg text-black">
            Go to Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="bg-gray-200 py-5 rounded-full items-center">
          <Text className="font-heading text-lg text-black">
            Book Again
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default CancelSuccessScreen;
