// components/BookingFooterCTA.js
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const BookingFooterCTA = () => {
  return (
    <View className="px-4 py-3 bg-white border-t border-gray-200">
      <View className="flex-row justify-between mb-2">
        <Text className="text-gray-500 text-xs">
          Estimated Arrival
        </Text>
        <Text className="text-gray-500 text-xs">
          Distance
        </Text>
      </View>

      <View className="flex-row justify-between mb-3">
        <Text className="font-heading text-lg">15 mins</Text>
        <Text className="font-heading text-lg">2.5 km</Text>
      </View>

      <TouchableOpacity className="bg-blue-600 py-3 rounded-xl">
        <Text className="text-white text-center font-heading">
          View Full Journey Details →
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default BookingFooterCTA;
