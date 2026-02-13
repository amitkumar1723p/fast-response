import React, { useEffect } from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function ShimmerCard() {

  const shimmer = useSharedValue(-width);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(width, { duration: 1200 }),
      -1,
      false
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: shimmer.value }],
    };
  });

  return (
    <View className="mb-[20px] mt-[8px] mr-[16px] w-[148px] overflow-hidden rounded-[12px] bg-[#E5E7EB]">

      {/* SHIMMER EFFECT */}
      <Animated.View
        style={[
          shimmerStyle,
          {
            position: "absolute",
            width: 120,
            height: "100%",
            backgroundColor: "#F9FAFB",
            opacity: 0.6,
          },
        ]}
      />

      {/* CARD STRUCTURE */}
      <View className="h-[280px] px-[20px] pt-6 pb-4">

        <View className="w-[118px] h-[118px] bg-[#D1D5DB] rounded-lg self-center mb-4" />

        <View className="h-3 bg-[#D1D5DB] rounded w-full mb-2" />
        <View className="h-3 bg-[#D1D5DB] rounded w-2/3 mb-4" />

        <View className="h-4 bg-[#D1D5DB] rounded w-1/2 mt-auto mb-3" />

        <View className="h-[36px] bg-[#D1D5DB] rounded-lg" />

      </View>
    </View>
  );
}
