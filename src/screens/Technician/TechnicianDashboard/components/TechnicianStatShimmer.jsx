import React, { useEffect } from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function TechnicianStatShimmer() {

  const shimmer = useSharedValue(-width);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(width, { duration: 1200 }),
      -1,
      false
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmer.value }],
  }));

  return (
    <View className="flex-row mt-4 px-2 justify-between">

      {[1,2,3,4].map((_,i)=>(
        <View
          key={i}
          className="overflow-hidden bg-[#E5E7EB] rounded-2xl"
          style={{
            width: (width - 32) / 4,
            height: 80
          }}
        >

          <Animated.View
            style={[
              shimmerStyle,
              {
                position: "absolute",
                width: 80,
                height: "100%",
                backgroundColor: "#F9FAFB",
                opacity: 0.5,
              },
            ]}
          />

          <View className="flex-1 justify-center items-center">

            <View className="w-6 h-6 bg-[#D1D5DB] rounded-full mb-2" />

            <View className="h-2 w-[40px] bg-[#D1D5DB] rounded mb-1" />

            <View className="h-3 w-[30px] bg-[#D1D5DB] rounded" />

          </View>

        </View>
      ))}

    </View>
  );
}
