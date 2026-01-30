import React, { useState } from "react";
import { View, Dimensions, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from "react-native-reanimated";
import { runOnJS } from "react-native-worklets";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = 90;
const RADIUS = 120;

export default function CurvedCarousel({ data = []  , setSelectedWork}) {
  const scrollX = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
    onMomentumEnd: (event) => {
      const index = Math.round(event.contentOffset.x / ITEM_WIDTH);
      runOnJS(setActiveIndex)(index);
         
    },
  });

   // change map section acoridng  work id

    React.useEffect(() => {
  if (data?.length && setSelectedWork) {
     console.log(data[activeIndex])
     setSelectedWork(data[activeIndex]);
  }
}, [activeIndex , data]);

  return (
    <View style={{ height: 180 }}>
      <Animated.ScrollView
        horizontal
        snapToInterval={ITEM_WIDTH}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingHorizontal: (width - ITEM_WIDTH) / 2,
        }}
      >
        {data.map((item, index) => (
          <CarouselItem
          setSelectedWork ={setSelectedWork}
            key={item.id + index}
            item={item}
            index={index}
            scrollX={scrollX}
            activeIndex={activeIndex}
          />
        ))}
      </Animated.ScrollView>
    </View>
  );
}





const CarouselItem = ({ item, index, scrollX, activeIndex }) => {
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

  const isActive = index === activeIndex;

  return (
    <Animated.View
      style={[
        {
          width: ITEM_WIDTH,
          height: 80,
          marginHorizontal: 5,
          borderRadius: 16,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: isActive ? "#2563EB" : "#EF4444",
        },
        animatedStyle,
      ]}
    >
      <Text style={{ color: "#fff", fontSize: 12 }}>{item.title}</Text>
    </Animated.View>
  );
};


