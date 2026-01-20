// import React, { useRef } from "react";
// import { View, Text, FlatList } from "react-native";

// const ITEM_HEIGHT = 40;

// export default function WheelPicker({ data, value, onChange, width = 70 }) {
//   const listRef = useRef(null);

//   return (
//     <FlatList
//       ref={listRef}
//       data={data}
//       keyExtractor={(item) => item}
//       showsVerticalScrollIndicator={false}
//       snapToInterval={ITEM_HEIGHT}
//       decelerationRate="fast"
//       style={{ width }}
//       contentContainerStyle={{
//         paddingVertical: ITEM_HEIGHT,
//       }}
//       onMomentumScrollEnd={(e) => {
//         const index = Math.round(
//           e.nativeEvent.contentOffset.y / ITEM_HEIGHT
//         );
//         onChange(data[index]);
//       }}
//       renderItem={({ item }) => (
//         <View
//           style={{
//             height: ITEM_HEIGHT,
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Text
//             style={{
//               fontSize: 16,
//               fontWeight: item === value ? "600" : "400",
//               color: item === value ? "#000" : "#999",
//             }}
//           >
//             {item}
//           </Text>
//         </View>
//       )}
//     />
//   );
// }


// import React, { useRef, useEffect } from "react";
// import { View, Text, FlatList } from "react-native";

// const ITEM_HEIGHT = 40;

// export default function WheelPicker({
//   data,
//   value,
//   onChange,
//   width = 70,
// }) {
//   const listRef = useRef(null);

//   // 🔥 initial scroll (jab screen open ho)
//   useEffect(() => {
//     const index = data.indexOf(value);
//     if (index >= 0 && listRef.current) {
//       listRef.current.scrollToOffset({
//         offset: index * ITEM_HEIGHT,
//         animated: false,
//       });
//     }
//   }, []);

//   return (
//     <FlatList
//       ref={listRef}
//       data={data}
//       keyExtractor={(item) => item}
//       showsVerticalScrollIndicator={false}
//       snapToInterval={ITEM_HEIGHT}
//       decelerationRate="fast"
//       nestedScrollEnabled // 🔥 ScrollView conflict FIX
//       style={{ width }}
//       contentContainerStyle={{
//         paddingVertical: ITEM_HEIGHT,
//       }}
//       onMomentumScrollEnd={(e) => {
//         const index = Math.round(
//           e.nativeEvent.contentOffset.y / ITEM_HEIGHT
//         );
//         onChange(data[index]);
//       }}
//       renderItem={({ item }) => (
//         <View
//           style={{
//             height: ITEM_HEIGHT,
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Text
//             style={{
//               fontSize: 16,
//               fontWeight: item === value ? "600" : "400",
//               color: item === value ? "#000" : "#9CA3AF",
//             }}
//           >
//             {item}
//           </Text>
//         </View>
//       )}
//     />
//   );
// }


import React, { useRef, useEffect } from "react";
import { View, Text, FlatList } from "react-native";

const ITEM_HEIGHT = 40;

export default function WheelPicker({
  data,
  value,
  onChange,
  width = 70,
}) {
  const listRef = useRef(null);

  // 🔥 initial scroll to selected value
  useEffect(() => {
    const index = data.indexOf(value);
    if (index >= 0 && listRef.current) {
      listRef.current.scrollToOffset({
        offset: index * ITEM_HEIGHT,
        animated: false,
      });
    }
  }, [value]);

  return (
    <FlatList
      ref={listRef}
      data={data}
      keyExtractor={(item) => item}
      showsVerticalScrollIndicator={false}
      snapToInterval={ITEM_HEIGHT}
      decelerationRate="fast"
      nestedScrollEnabled
      style={{ width }}
      contentContainerStyle={{
        paddingVertical: ITEM_HEIGHT,
      }}
      onMomentumScrollEnd={(e) => {
        const index = Math.round(
          e.nativeEvent.contentOffset.y / ITEM_HEIGHT
        );
        onChange(data[index]);
      }}
      renderItem={({ item }) => (
        <View
          style={{
            height: ITEM_HEIGHT,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: item === value ? "600" : "400",
              color: item === value ? "#000" : "#9CA3AF",
            }}
          >
            {item}
          </Text>
        </View>
      )}
    />
  );
}
