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
      style={[styles.container, { transform: [{ scale: scaleAnim }], 
     marginHorizontal:16 ,marginTop:15
    }] }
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
