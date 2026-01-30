import React from "react";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";
import { View, Text, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
} from "react-native-reanimated";
const { width } = Dimensions.get("window");

export default function ArcBackground() {
  return (
    <Svg width={width} height={220} style={{ position: "absolute",  backgroundColor:'red'}}>
      <Defs>
        <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#E0EAFF" />
          <Stop offset="100%" stopColor="#ffffff" />
        </LinearGradient>
      </Defs>

      <Path
        d={`
          M 0 160
          Q ${width / 2} 10 ${width} 160
          L ${width} 220
          L 0 220
          Z
        `}
        fill="url(#grad)"
      />
    </Svg>
  );
}
 


 

const ITEM_WIDTH = 90;
const ARC_HEIGHT = 70;

export   function UltraArcCarousel({ data }) {
  const scrollX = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x;
    },
  });

  return (
    <Animated.ScrollView
      horizontal
      snapToInterval={ITEM_WIDTH}
      decelerationRate="fast"
      showsHorizontalScrollIndicator={false}
      onScroll={onScroll}
      scrollEventThrottle={16}
      contentContainerStyle={{
        paddingHorizontal: (width - ITEM_WIDTH) / 2,
        height: 160,
        alignItems: "flex-end",
      }}
    >
      {data.map((item, index) => {
        const animatedStyle = useAnimatedStyle(() => {
          const center = scrollX.value;
          const x = index * ITEM_WIDTH - center;
          const progress = x / width;

          const translateY = Math.sin(progress * Math.PI) * ARC_HEIGHT;

          const scale = 1.15 - Math.abs(progress) * 0.4;
          const opacity = 1 - Math.abs(progress) * 0.5;

          return {
            transform: [{ translateY }, { scale }],
            opacity,
          };
        });

        return (
          <Animated.View
            key={item.id}
            style={[
              {
                width: ITEM_WIDTH,
                height: 70,
                marginHorizontal: 6,
                backgroundColor: "#2563EB",
                borderRadius: 18,
                justifyContent: "center",
                alignItems: "center",
                shadowColor: "#2563EB",
                shadowOpacity: 0.4,
                shadowRadius: 12,
                elevation: 10,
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
  );
}
