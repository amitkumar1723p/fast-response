// components/BookingMapPlaceholder.js
import React from 'react';
import { View, Text, useWindowDimensions } from 'react-native';

const TrackingMapPlaceholder = () => {
  const { height, width } = useWindowDimensions();

  const isLandscape = width > height;

  // 🔥 Responsive height logic
  const mapHeight = isLandscape
    ? height * 0.45   // landscape me kam height
    : height * 0.32;  // portrait me zyada height

  return (
    <View
      style={{ height: mapHeight }}
      className="bg-gray-200 rounded-2xl items-center justify-center border border-rose-200"
    >
      <Text className="text-gray-500 font-heading">
        Map will be here
      </Text>
    </View>
  );
};

export default TrackingMapPlaceholder;
