//  import React from "react";
// import { View, TextInput } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// const SearchBar = ({ value, onChange }) => {
//   return (
//     <View
//       className="
//         flex-row items-center
//         bg-gray-50
//         border border-gray-200
//         rounded-2xl
//         px-4
//         h-[50px]
//       "
//     >
//       {/* 🔍 Search Icon */}
//       <Icon
//         name="search-outline"
//         size={20}
//         color="#9CA3AF"
//       />

//       {/* 🔤 Input */}
//       <TextInput
//         placeholder="Search for a service"
//         placeholderTextColor="#9CA3AF"
//         value={value}
//         onChangeText={onChange}
//         className="ml-3 flex-1 text-[15px] text-gray-900 font-body"
//         returnKeyType="search"
//       />
//     </View>
//   );
// };

// export default SearchBar;


// import React, { useEffect, useRef, useState } from "react";
// import { View, TextInput, Animated } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// const PLACEHOLDERS = [
//   "Search electrician services",
//   "Search plumber near you",
//   "Search AC service",
//   "Search home cleaning",
// ];

// const SearchBar = ({ value, onChange }) => {
//   const scaleAnim = useRef(new Animated.Value(1)).current;
//   const [index, setIndex] = useState(0);

//   // 🔁 placeholder rotate
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
//     }, 2500);

//     return () => clearInterval(timer);
//   }, []);

//   const onFocus = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1.03,
//       useNativeDriver: true,
//     }).start();
//   };

//   const onBlur = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       useNativeDriver: true,
//     }).start();
//   };

//   return (
//     <Animated.View
//       style={{ transform: [{ scale: scaleAnim }] }}
//       className="
//         flex-row items-center
//         bg-gray-50
//         border border-gray-200
//         rounded-2xl
//         px-4
//         h-[54px]
//       "
//     >
//       <Icon name="search-outline" size={22} color="#9CA3AF" />

//       <TextInput
//         placeholder={PLACEHOLDERS[index]}
//         placeholderTextColor="#9CA3AF"
//         value={value}
//         onChangeText={onChange}
//         onFocus={onFocus}
//         onBlur={onBlur}
//         className="ml-3 flex-1 text-[16px] text-gray-900 font-body"
//         returnKeyType="search"
//       />
//     </Animated.View>
//   );
// };

// export default SearchBar;

// import React, { useEffect, useRef, useState } from "react";
// import { View, TextInput, Animated } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// const PLACEHOLDERS = [
//   "Search electrician services",
//   "Search plumber near you",
//   "Search AC service",
//   "Search home cleaning",
// ];

// const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

// const SearchBar = ({ value, onChange }) => {
//   const scaleAnim = useRef(new Animated.Value(1)).current;

//   // placeholder fade animation
//   const fadeAnim = useRef(new Animated.Value(1)).current;
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       // fade out
//       Animated.timing(fadeAnim, {
//         toValue: 0,
//         duration: 300,
//         useNativeDriver: true,
//       }).start(() => {
//         // update index
//         setIndex((prev) => (prev + 1) % PLACEHOLDERS.length);

//         // fade in
//         Animated.timing(fadeAnim, {
//           toValue: 1,
//           duration: 300,
//           useNativeDriver: true,
//         }).start();
//       });
//     }, 2500);

//     return () => clearInterval(timer);
//   }, []);

//   const onFocus = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1.03,
//       useNativeDriver: true,
//     }).start();
//   };

//   const onBlur = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       useNativeDriver: true,
//     }).start();
//   };

//   return (
//     <Animated.View
//       style={{ transform: [{ scale: scaleAnim }] }}
//       className="
//         flex-row items-center
//         bg-gray-50
//         border border-gray-200
//         rounded-2xl
//         px-4
//         h-[54px]
//       "
//     >
//       <Icon name="search-outline" size={22} color="#9CA3AF" />

//       <AnimatedTextInput
//         placeholder={PLACEHOLDERS[index]}
//         placeholderTextColor="#9CA3AF"
//         value={value}
//         onChangeText={onChange}
//         onFocus={onFocus}
//         onBlur={onBlur}
//         className="ml-3 flex-1 text-[16px] text-gray-900 font-body"
//         returnKeyType="search"
//         style={{ opacity: fadeAnim }}
//       />
//     </Animated.View>
//   );
// };

// export default SearchBar;

// import React, { useEffect, useRef, useState } from "react";
// import { View, TextInput, Animated, StyleSheet } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// const PLACEHOLDERS = [
//   "Search electrician services",
//   "Search plumber near you",
//   "Search AC service",
//   "Search home cleaning",
// ];

// const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

// const ModernSearchBar = ({ value, onChange }) => {
//   const scaleAnim = useRef(new Animated.Value(1)).current;

//   // placeholder fade + slide animation
//   const fadeAnim = useRef(new Animated.Value(1)).current;
//   const slideAnim = useRef(new Animated.Value(0)).current;
//   const [index, setIndex] = useState(0);

//   // 🔁 placeholder animation
//   useEffect(() => {
//     const timer = setInterval(() => {
//       // fade out + slide up
//       Animated.parallel([
//         Animated.timing(fadeAnim, {
//           toValue: 0,
//           duration: 250,
//           useNativeDriver: true,
//         }),
//         Animated.timing(slideAnim, {
//           toValue: -5,
//           duration: 250,
//           useNativeDriver: true,
//         }),
//       ]).start(() => {
//         // update index
//         setIndex((prev) => (prev + 1) % PLACEHOLDERS.length);

//         // fade in + slide down
//         Animated.parallel([
//           Animated.timing(fadeAnim, {
//             toValue: 1,
//             duration: 250,
//             useNativeDriver: true,
//           }),
//           Animated.timing(slideAnim, {
//             toValue: 0,
//             duration: 250,
//             useNativeDriver: true,
//           }),
//         ]).start();
//       });
//     }, 3000); // 3s

//     return () => clearInterval(timer);
//   }, []);

//   const onFocus = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1.03,
//       useNativeDriver: true,
//       friction: 6,
//       tension: 80,
//     }).start();
//   };

//   const onBlur = () => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       useNativeDriver: true,
//       friction: 6,
//       tension: 80,
//     }).start();
//   };

//   return (
//     <Animated.View
//       style={[styles.container, { transform: [{ scale: scaleAnim }] }]}
//     >
//       {/* 🔍 Icon */}
//       <Icon name="search-outline" size={22} color="#9CA3AF" />

//       {/* 🔤 Animated placeholder */}
//       <AnimatedTextInput
//         value={value}
//         onChangeText={onChange}
//         onFocus={onFocus}
//         onBlur={onBlur}
//         returnKeyType="search"
//         style={[
//           styles.input,
//           {
//             opacity: fadeAnim,
//             transform: [{ translateY: slideAnim }],
//           },
//         ]}
//         placeholder={PLACEHOLDERS[index]}
//         placeholderTextColor="#9CA3AF"
//       />
//     </Animated.View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#F9FAFB",
//     borderRadius: 28,
//     paddingHorizontal: 16,
//     height: 54,
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   input: {
//     flex: 1,
//     marginLeft: 12,
//     fontSize: 16,
//     color: "#111827",
//     fontFamily: "Inter-Medium",
//   },
// });

// export default ModernSearchBar;


import React, { useEffect, useRef, useState } from "react";
import { View, TextInput, Animated, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const PLACEHOLDERS = [
  "Search electrician services",
  "Search plumber near you",
  "Search AC service",
  "Search home cleaning",
];

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const ModernSearchBar = ({ value, onChange }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // placeholder fade + slide animation
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);

  // 🔁 placeholder animation only if input empty
  useEffect(() => {
    if (value) return; // stop animation if user typed something

    const timer = setInterval(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -5,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIndex((prev) => (prev + 1) % PLACEHOLDERS.length);

        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [value]);

  const onFocus = () => {
    Animated.spring(scaleAnim, {
      toValue: 1.03,
      useNativeDriver: true,
      friction: 6,
      tension: 80,
    }).start();
  };

  const onBlur = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
      tension: 80,
    }).start();
  };

  return (
    <Animated.View
      style={[styles.container, { transform: [{ scale: scaleAnim }] }]}
    >
      <Icon name="search-outline" size={22} color="#9CA3AF" />

      <AnimatedTextInput
        value={value}
        onChangeText={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        returnKeyType="search"
        style={[
          styles.input,
          !value && {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
        placeholder={PLACEHOLDERS[index]}
        placeholderTextColor="#9CA3AF"
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 28,
    paddingHorizontal: 16,
    height: 54,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#111827",
    fontFamily: "Inter-Medium",
  },
});

export default ModernSearchBar;
