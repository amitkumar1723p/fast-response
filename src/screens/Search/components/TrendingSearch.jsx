// import React from "react";
// import { View, Text, Pressable } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// const THEME_COLOR = "#2563EB";

// const TrendingSearch = ({ data, onPress }) => {
//   return (
//     <View className="mt-8">
//       {/* 🔥 Section Title */}
//       <View className="flex-row items-center mb-4">
//         <Icon
//           name="trending-up-outline"
//           size={20}
//           color={THEME_COLOR}
//         />
//         <Text className="ml-2 text-lg font-heading">
//           Trending Searches
//         </Text>
//       </View>

//       {/* 🔹 Chips */}
//       <View className="flex-row flex-wrap">
//         {data.map((item, index) => (
//           <Pressable
//             key={index}
//             onPress={() => onPress(item)}
//             android_ripple={{ color: "#2563EB22" }}
//             className="
//               flex-row
//               items-center
//               bg-gray-100
//               rounded-full
//               px-4
//               py-2
//               mr-3
//               mb-3
//             "
//           >
//             {/* 🔍 Chip Icon */}
//             <Icon
//               name="search-outline"
//               size={14}
//               color="#4B5563"
//             />

//             <Text className="ml-2 text-sm font-body text-gray-800">
//               {item}
//             </Text>
//           </Pressable>
//         ))}
//       </View>
//     </View>
//   );
// };

// export default TrendingSearch;


import React, { useRef } from "react";
import { View, Text, Pressable, Animated } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const THEME_COLOR = "#2563EB";

const TrendingChip = ({ label, onPress }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.92,
        duration: 70,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 70,
        useNativeDriver: true,
      }),
    ]).start();

    onPress(label);
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={handlePress}
        android_ripple={{ color: "#2563EB22" }}
        className="
          flex-row items-center
          bg-gray-100
          rounded-full
          px-4 py-2
          mr-3 mb-3
        "
      >
        <Icon name="search-outline" size={14} color="#4B5563" />
        <Text className="ml-2 text-sm font-body text-gray-800">
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
};

const TrendingSearch = ({ data, onPress }) => {
  return (
    <View className="mt-8">
      <View className="flex-row items-center mb-4">
        <Icon name="trending-up-outline" size={20} color={THEME_COLOR} />
        <Text className="ml-2 text-lg font-heading">
          Trending Searches
        </Text>
      </View>

      <View className="flex-row flex-wrap">
        {data.map((item, index) => (
          <TrendingChip
            key={index}
            label={item}
            onPress={onPress}
          />
        ))}
      </View>
    </View>
  );
};

export default TrendingSearch;
