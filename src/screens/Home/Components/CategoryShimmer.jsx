import React, { useEffect } from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function CategoryShimmer() {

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
    <View className="mb-6 px-[24px] overflow-hidden bg-[#E5E7EB] rounded-2xl">

      <Animated.View
        style={[
          shimmerStyle,
          {
            position: "absolute",
            width: 120,
            height: "100%",
            backgroundColor: "#F9FAFB",
            opacity: 0.5,
          },
        ]}
      />

      <View className="py-4">
        <View className="h-4 w-[120px] bg-[#D1D5DB] rounded mb-4" />

        <View className="flex-row">
          {[1,2,3].map((_,i)=>(
            <View
              key={i}
              className="mr-4 items-center"
              style={{ width: width * 0.28 }}
            >
              <View className="w-full h-[90px] bg-[#D1D5DB] rounded-2xl mb-2" />
              <View className="h-3 w-[60px] bg-[#D1D5DB] rounded" />
            </View>
          ))}
        </View>
      </View>

    </View>
  );
}
