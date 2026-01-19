// components/BookingMapPlaceholder.js
import React from 'react';
import { View, Text } from 'react-native';

const BookingMapPlaceholder = () => {
  return (
    <View className="bg-gray-200 rounded-2xl h-64 items-center justify-center">
      <Text className="text-gray-500 font-heading">
        Map will be here
      </Text>
    </View>
  );
};

export default BookingMapPlaceholder;
