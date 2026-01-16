 

import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  Animated,
} from "react-native";
import SubServiceHeader from "./SubServiceHeader";
const THEME_COLOR = "#2563EB";

const SubServiceChips = ({ title, data, onSelect ,onPress }) => {
  const [selected, setSelected] = useState(null);

  // 🔥 service change animation
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  // 🔥 chip press animation
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(8);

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
  }, [data]);

  if (!data?.length) return null;

  const handlePress = (item) => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();

    setSelected(item);
    onSelect?.(item);
     onPress(title)
  };
 
    
  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}
      className="mt-6"
    >
         <SubServiceHeader title={title} />

      <FlatList
        data={data}
        numColumns={4}
        keyExtractor={(item, index) => index.toString()}
        columnWrapperStyle={{ gap: 10 }}
        contentContainerStyle={{ paddingBottom: 12 }}
        renderItem={({ item }) => {
          const isActive = selected === item;

          return (
            <Animated.View
              style={{
                transform: [{ scale }],
                flex: 1,
              }}
            >
              <Pressable
                onPress={() => handlePress(item)}
                android_ripple={{ color: "#2563EB22" }}
                style={
                  isActive
                    ? {
                        backgroundColor: THEME_COLOR,
                        borderColor: THEME_COLOR,
                        shadowColor: THEME_COLOR,
                        shadowOpacity: 0.35,
                        shadowRadius: 6,
                        elevation: 4,
                      }
                    : {
                        backgroundColor: "#F9FAFB",
                        borderColor: "#E5E7EB",
                      }
                }
                className="
                  items-center
                  justify-center
                  rounded-full
                  px-3
                  py-2.5
                  mb-3
                  border
                "
              >
                <Text
                  numberOfLines={1}
                  className={`text-xs font-body ${
                    isActive ? "text-white" : "text-gray-800"
                  }`}
                >
                  {item}
                </Text>
              </Pressable>
            </Animated.View>
          );
        }}
      />
    </Animated.View>
  );
};

export default SubServiceChips;


