import React, { useEffect, useRef } from 'react';
import { Animated, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

const OfflineBanner = ({ visible }) => {
  const translateY = useRef(new Animated.Value(-80)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -80,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (

     
    <Animated.View
      style={{
        transform: [{ translateY }],
        opacity,
      }}
      className="
        absolute
        top-[50px]
        left-4
        right-4
        z-50
        bg-yellow-100
        border
        border-yellow-300
        rounded-2xl
        px-4
        py-3
        flex-row
        items-center
      "
    >
      <Icon name="cloud-offline-outline" size={18} color="#92400e" />

      <Text className="text-xs text-yellow-900 ml-2 flex-1">
        You’re offline · Showing saved results
      </Text>
    </Animated.View>
  );
};

export default OfflineBanner;
