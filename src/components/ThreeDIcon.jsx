// components/ThreeDIcon.jsx
import React, { useRef } from "react";
import { Animated, View } from "react-native";

const ThreeDIcon = ({ Icon, size = 45, active = false }) => {
  const anim = useRef(new Animated.Value(0)).current;

  // parent se control
  React.useEffect(() => {
    Animated.spring(anim, {
      toValue: active ? 1 : 0,
      speed: 22,
      bounciness: 3,
      useNativeDriver: true,
    }).start();
  }, [active]);

  return (
    <View
      style={{
        width: size + 10,
        height: size + 10,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* shadow */}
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

      {/* icon */}
      <Animated.View
        style={{
          transform: [
            { perspective: 800 },
            {
              translateY: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [-5, -1],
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
    </View>
  );
};

export default ThreeDIcon;
