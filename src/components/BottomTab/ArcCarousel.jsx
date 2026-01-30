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
const ARC_HEIGHT = 80;

 


const CENTER_OFFSET = -40; // 🔥 tune this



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
              borderRadius:'100%',
                marginTop:10,
                marginBottom:10,
                backgroundColor:"red",
                width:  40,
                 height: 40,
                marginHorizontal: 6,
                backgroundColor: "red",
              
                justifyContent: "center",
                alignItems: "center",
              },
              animatedStyle,
            ]}
          >
            <Text style={{ color: "#fff" }}> </Text>
          </Animated.View>
        );
      })}
    </Animated.ScrollView>
  );
}

// import React from "react";
// import { View, Text, Dimensions } from "react-native";
// import Animated, {
//   useSharedValue,
//   useAnimatedScrollHandler,
//   useAnimatedStyle,
//   interpolate,
//   Extrapolate,
//   useAnimatedReaction,
// } from "react-native-reanimated";
// import { runOnJS } from "react-native-worklets";

// const { width } = Dimensions.get("window");

// const ITEM_SIZE = 60;       // circle size
// const ITEM_GAP = 12;        // gap between items
// const ITEM_WIDTH = ITEM_SIZE + ITEM_GAP;

// const ARC_HEIGHT = 45;      // curve height
// const VISIBLE_ITEMS = 3;    // ✅ default visible items = 3

// export default function ArcCarousel({ data, onItemChange }) {
//   const scrollX = useSharedValue(0);
//   const selectedIndex = useSharedValue(0);

//   const totalWidth = ITEM_WIDTH * VISIBLE_ITEMS;

//   const onScroll = useAnimatedScrollHandler({
//     onScroll: (e) => {
//       scrollX.value = e.contentOffset.x;
//       selectedIndex.value = Math.round(scrollX.value / ITEM_WIDTH);
//     },
//   });

//   useAnimatedReaction(
//     () => selectedIndex.value,
//     (index) => {
//       if (data[index] && onItemChange) {
//         runOnJS(onItemChange)(data[index]);
//       }
//     }
//   );

//   return (
//     <View
//       style={{
//         width: totalWidth,           // ✅ only 3 items visible
//         alignSelf: "center",
//         overflow: "hidden",          // ✅ cut left/right items
//       }}
//     >
//       <Animated.ScrollView
//         horizontal
//         snapToInterval={ITEM_WIDTH}
//         decelerationRate="fast"
//         showsHorizontalScrollIndicator={false}
//         onScroll={onScroll}
//         scrollEventThrottle={16}
//         contentContainerStyle={{
//           paddingHorizontal:
//             data.length <= VISIBLE_ITEMS
//               ? (totalWidth - data.length * ITEM_WIDTH) / 2
//               : totalWidth / 2 - ITEM_WIDTH / 2,
//         }}
//       >
//         {data.map((item, index) => {
//           const animatedStyle = useAnimatedStyle(() => {
//             const x = index * ITEM_WIDTH - scrollX.value;

//             // ✅ REAL ARC CURVE (camera like)
//             const translateY = interpolate(
//               x,
//               [-ITEM_WIDTH, 0, ITEM_WIDTH],
//               [ARC_HEIGHT, -10, ARC_HEIGHT],
//               Extrapolate.CLAMP
//             );

//             const scale = interpolate(
//               x,
//               [-ITEM_WIDTH, 0, ITEM_WIDTH],
//               [0.7, 1.5, 0.7],
//               Extrapolate.CLAMP
//             );

//             const opacity = interpolate(
//               x,
//               [-ITEM_WIDTH, 0, ITEM_WIDTH],
//               [0.4, 1, 0.4],
//               Extrapolate.CLAMP
//             );

//             return {
//               transform: [{ translateY }, { scale }],
//               opacity,
//             };
//           });

//           return (
//             <Animated.View
//               key={item.id}
//               style={[
//                 {
//                   width: ITEM_SIZE,
//                   height: ITEM_SIZE,
//                   borderRadius: ITEM_SIZE / 2,
//                   backgroundColor: "#2563EB",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   marginHorizontal: ITEM_GAP / 2,
//                 },
//                 animatedStyle,
//               ]}
//             >
//               <Text style={{ color: "#fff", fontSize: 11 }}>
//                 {item.title}
//               </Text>
//             </Animated.View>
//           );
//         })}
//       </Animated.ScrollView>
//     </View>
//   );
// }





