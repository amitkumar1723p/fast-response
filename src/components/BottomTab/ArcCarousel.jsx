import React from "react";
import { View, Text, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
  useAnimatedReaction,
} from "react-native-reanimated";
import { runOnJS } from "react-native-worklets";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = 80;
const ARC_HEIGHT =120;
 

 



 export default function ArcCarousel({ data, onItemChange }) {
     
  const scrollX = useSharedValue(0);
  const selectedIndex = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x;
      selectedIndex.value = Math.round(
        scrollX.value / ITEM_WIDTH
      );
    },
  });

  useAnimatedReaction(
    () => selectedIndex.value,
    (index) => {
      if (data[index] && onItemChange) {
        runOnJS(onItemChange)(data[index]);
      }
    }
  );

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
        alignItems: "flex-start",
        justifyContent:"center" ,
         positio20n:'relative',
         backgroundColor:"red"
       
          
       
      }}
    >
      {data.map((item, index) => {
        const animatedStyle = useAnimatedStyle(() => {
          const x = index * ITEM_WIDTH - scrollX.value;

          const translateY = interpolate(
            x,
            [-width / 2, 0, width / 2],
            [ARC_HEIGHT, 0, ARC_HEIGHT],
            Extrapolate.CLAMP
          );

          const scale = interpolate(
            x,
            [-width / 2, 0, width / 2],
            [0.8, 1.15, 0.8],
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
                marginTop:10,
                backgroundColor:"red",
                width:  50,
                 height: 50,
                marginHorizontal: 6,
                backgroundColor: "#2563EB",
                borderRadius: '100%',
                justifyContent: "center",
                alignItems: "center",
              },
                animatedStyle,
            ]}
          >
            <Text style={{ color: "#fff" }}>{item.title}</Text>
          </Animated.View>
        );
      })}
    </Animated.ScrollView>
  );
}
