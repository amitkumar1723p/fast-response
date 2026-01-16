import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const OfflineEmptyState = () => {
  const scale = useRef(new Animated.Value(0.95)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={{
        transform: [{ scale }],
        opacity,
      }}
      className="
        flex-1
        items-center
        justify-center
        mt-10
        px-4
      "
    >
      {/* 🔌 Icon */}
      <View className="bg-gray-100 rounded-full p-5 mb-4">
        <Icon
          name="wifi-off-outline"
          size={42}
          color="#6b7280"
        />
      </View>

      {/* 🧠 Title */}
      <Text className="text-base font-semibold text-gray-800 mb-1">
        You’re offline
      </Text>

      {/* 📝 Subtitle */}
      <Text className="text-sm text-gray-500 text-center leading-5">
        Check your internet connection.
        {'\n'}
        No saved services available for this category.
      </Text>
    </Animated.View>
  );
};

export default OfflineEmptyState;
