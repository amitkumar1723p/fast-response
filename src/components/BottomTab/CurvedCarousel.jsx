import React from "react";
import { View, Dimensions, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = 90;
const RADIUS = 120;

export default function CurvedCarousel({ data }) {
  const scrollX = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  return (
    <View style={{ height: 180 }}>
      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingHorizontal: (width - ITEM_WIDTH) / 2,
        }}
      >
        {data.map((item, index) => {
          const animatedStyle = useAnimatedStyle(() => {
            const position = index * ITEM_WIDTH - scrollX.value;

            const translateY = interpolate(
              position,
              [-ITEM_WIDTH, 0, ITEM_WIDTH],
              [40, 0, 40],
              Extrapolate.CLAMP
            );

            const scale = interpolate(
              position,
              [-ITEM_WIDTH, 0, ITEM_WIDTH],
              [0.8, 1.2, 0.8],
              Extrapolate.CLAMP
            );

            return {
              transform: [{ translateY }, { scale }],
            };
          });

          return (
            <Animated.View
              key={item.id}
              style={[
                {
                  width: ITEM_WIDTH,
                  height: 80,
                  marginHorizontal: 5,
                  backgroundColor: "#2563EB",
                  borderRadius: 16,
                  justifyContent: "center",
                  alignItems: "center",
                },
                animatedStyle,
              ]}
            >
              <Text style={{ color: "#fff", fontSize: 12 }}>
                {item.title}
              </Text>
            </Animated.View>
          );
        })}
      </Animated.ScrollView>
    </View>
  );
}



