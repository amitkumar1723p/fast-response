// components/ThreeDIcon.jsx
import React, { useRef } from "react";
import { Animated, Pressable, View } from "react-native";

const ThreeDIcon = ({ Icon, size = 45 }) => {
  const anim = useRef(new Animated.Value(0)).current;

  const pressIn = () => {
    Animated.spring(anim, {
      toValue: 1,
      speed: 22,
      bounciness: 3,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(anim, {
      toValue: 0,
      speed: 22,
      bounciness: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable onPressIn={pressIn} onPressOut={pressOut}>
      <View
        style={{
          width: size + 10,
          height: size + 10,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* 🔹 SOFT BASE SHADOW (very light, grounded) */}
        <Animated.View
          style={{
            position: "absolute",
            bottom: 2,
            width: size * 0.8,
            height: 6,
            backgroundColor: "rgba(0,0,0,0.15)",
            borderRadius: 999,
            transform: [
              {
                scaleX: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0.9],
                }),
              },
            ],
          }}
        />

        {/* 🔹 MAIN ICON (REAL DAB 3D FEEL) */}
        <Animated.View
          style={{
            transform: [
              { perspective: 800 }, // 🔥 depth
              {
                translateY: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-5, -1], // 👈 dab motion
                }),
              },
              {
                rotateX: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0deg", "8deg"],
                }),
              },
              {
                scale: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0.97],
                }),
              },
            ],
          }}
        >
          <Icon width={size} height={size} />
        </Animated.View>

        {/* 🔹 TOP HIGHLIGHT (very subtle) */}
        <Animated.View
          style={{
            position: "absolute",
            top: 1,
            opacity: 0.08,
          }}
        >
          <Icon width={size} height={size} />
        </Animated.View>
      </View>
    </Pressable>
  );
};

export default ThreeDIcon;
