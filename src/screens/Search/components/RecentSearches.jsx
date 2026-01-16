// import React, { useEffect, useRef } from "react";
// import {
//   View,
//   Text,
//   Pressable,
//   Animated,
// } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// const THEME_COLOR = "#2563EB";

// const RecentSearches = ({ data, onPress, onClear }) => {
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const slideAnim = useRef(new Animated.Value(10)).current;

//   useEffect(() => {
//     if (!data.length) return;

//     fadeAnim.setValue(0);
//     slideAnim.setValue(10);

//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 220,
//         useNativeDriver: true,
//       }),
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 220,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, [data]);

//   if (!data.length) return null;

//   return (
//     <Animated.View
//       style={{
//         opacity: fadeAnim,
//         transform: [{ translateY: slideAnim }],
//       }}
//       className="mt-8"
//     >
//       {/* Header */}
//       <View className="flex-row justify-between items-center mb-4">
//         <View className="flex-row items-center">
//           <Icon name="time-outline" size={18} color={THEME_COLOR} />
//           <Text className="ml-2 text-lg font-heading">
//             Recent Searches
//           </Text>
//         </View>

//         <Pressable onPress={onClear}>
//           <Text className="text-sm text-red-500 font-body">
//             Clear
//           </Text>
//         </Pressable>
//       </View>

//       {/* Chips */}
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
//     </Animated.View>
//   );
// };

// export default RecentSearches;


    // import React, { useEffect, useRef } from "react";
    // import { View, Text, Pressable, Animated } from "react-native";
    // import Icon from "react-native-vector-icons/Ionicons";

    // const THEME_COLOR = "#2563EB";

    // const RecentSearches = ({ data, onPress, onClear ,query }) => {
    // const fadeAnim = useRef(new Animated.Value(0)).current;
    // const slideAnim = useRef(new Animated.Value(10)).current;

    // useEffect(() => {
    //     if (!data.length) return;

    //     fadeAnim.setValue(0);
    //     slideAnim.setValue(10);

    //     Animated.parallel([
    //     Animated.timing(fadeAnim, {
    //         toValue: 1,
    //         duration: 220,
    //         useNativeDriver: true,
    //     }),
    //     Animated.timing(slideAnim, {
    //         toValue: 0,
    //         duration: 220,
    //         useNativeDriver: true,
    //     }),
    //     ]).start();
    // }, [data]);

    // if (!data.length) return null;

    // return (
    //     <Animated.View
    //     style={{
    //         opacity: fadeAnim,
    //         transform: [{ translateY: slideAnim }],
    //     }}
    //     className="mt-8"
    //     >
    //     {/* Header */}
    //     <View className="flex-row justify-between items-center mb-4">
    //         <View className="flex-row items-center">
    //         <Icon name="time-outline" size={18} color={THEME_COLOR} />
    //         <Text className="ml-2 text-lg font-heading">Recent Searches</Text>
    //         </View>

    //         <Pressable onPress={onClear}>
    //         <Text className="text-sm text-red-500 font-body">Clear</Text>
    //         </Pressable>
    //     </View>

    //     {/* Chips */}
    //     <View className="flex-row flex-wrap">
    //         {data.map((item, index) => {
    //         const scaleAnim = new Animated.Value(1);

    //         const handlePressIn = () => {
    //             Animated.spring(scaleAnim, {
    //             toValue: 0.95,
    //             useNativeDriver: true,
    //             }).start();
    //         };

    //         const handlePressOut = () => {
    //             Animated.spring(scaleAnim, {
    //             toValue: 1,
    //             friction: 3,
    //             tension: 40,
    //             useNativeDriver: true,
    //             }).start();
    //         };

    //         const handlePress = () => {
    //             onPress(item);
    //             console.log(item ,query ,"item and querruy")

    //             if(item == query){
                    
    //                 fadeAnim.setValue(0);
    //     slideAnim.setValue(10);  // stop animaiton
    //             }
                    
    //         };

    //         return (
    //             <Animated.View
    //             key={index}
    //             style={{ transform: [{ scale: scaleAnim }] }}
    //             >
    //             <Pressable
    //                 onPressIn={handlePressIn}
    //                 onPressOut={handlePressOut}
    //                 onPress={handlePress}
    //                 android_ripple={{ color: "#2563EB22" }}
    //                 className="
    //                 flex-row
    //                 items-center
    //                 bg-gray-100
    //                 rounded-full
    //                 px-4
    //                 py-2
    //                 mr-3
    //                 mb-3
    //                 "
    //             >
    //                 <Icon name="search-outline" size={14} color="#4B5563" />
    //                 <Text className="ml-2 text-sm font-body text-gray-800">
    //                 {item}
    //                 </Text>
    //             </Pressable>
    //             </Animated.View>
    //         );
    //         })}
    //     </View>
    //     </Animated.View>
    // );
    // };

    // export default RecentSearches;


    import React, { useEffect, useRef } from "react";
import { View, Text, Pressable, Animated } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const THEME_COLOR = "#2563EB";

const RecentSearches = ({ data, onPress, onClear, query }) => {
  console.log(data ,"data")
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(10)).current;

  const prevDataRef = useRef([]);

  // Scale anims for chips stored in ref object
  const scaleAnimsRef = useRef({});

  useEffect(() => {
    if (!data.length) return;
   console.log(data ,"data")
    const prevData = prevDataRef.current;
    const isSame =
      prevData.length === data.length &&
      prevData.every((item, i) => item === data[i]);

    if (isSame) return;

    fadeAnim.setValue(0);
    slideAnim.setValue(10);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();

    prevDataRef.current = data;
  }, [data]);

  if (!data.length) return null;
    
  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}
      className="mt-8"
    >
      {/* Header */}
      <View className="flex-row justify-between items-center mb-4">
        <View className="flex-row items-center">
          <Icon name="time-outline" size={18} color={THEME_COLOR} />
          <Text className="ml-2 text-lg font-heading">Recent Searches</Text>
        </View>

        <Pressable onPress={onClear}>
          <Text className="text-sm text-red-500 font-body">Clear</Text>
        </Pressable>
      </View>

      {/* Chips */}
      <View className="flex-row flex-wrap">
        {data.map((item, index) => {
          // ✅ Only create scaleAnim once per item
          if (!scaleAnimsRef.current[item]) {
            scaleAnimsRef.current[item] = new Animated.Value(1);
          }
          const scaleAnim = scaleAnimsRef.current[item];

          const handlePressIn = () => {
            Animated.spring(scaleAnim, {
              toValue: 0.95,
              useNativeDriver: true,
            }).start();
          };

          const handlePressOut = () => {
            Animated.spring(scaleAnim, {
              toValue: 1,
              friction: 3,
              tension: 40,
              useNativeDriver: true,
            }).start();
          };

          const handlePress = () => {
            onPress(item);
          };

          return (
            <Animated.View
              key={index}
              style={{ transform: [{ scale: scaleAnim }] }}
            >
              <Pressable
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                onPress={handlePress}
                android_ripple={{ color: "#2563EB22" }}
                className="
                  flex-row
                  items-center
                  bg-gray-100
                  rounded-full
                  px-4
                  py-2
                  mr-3
                  mb-3
                "
              >
                <Icon name="search-outline" size={14} color="#4B5563" />
                <Text className="ml-2 text-sm font-body text-gray-800">
                  {item}
                </Text>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>
    </Animated.View>
  );
};

export default RecentSearches;
