import React, { useEffect } from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function OrderListSkeleton() {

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
    <View className="px-4">

      {[1,2,3,4,5].map((_,i)=>(
        <View
          key={i}
          className="bg-[#E5E7EB] rounded-2xl mb-3 overflow-hidden"
          style={{ height: 110 }}
        >

          <Animated.View
            style={[
              shimmerStyle,
              {
                position: "absolute",
                width: 100,
                height: "100%",
                backgroundColor: "#F9FAFB",
                opacity: 0.4,
              },
            ]}
          />

        </View>
      ))}

    </View>
  );
}
