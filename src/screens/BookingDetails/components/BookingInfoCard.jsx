// components/BookingInfoCard.js
import React from 'react';
import { View, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const BookingInfoCard = () => {
  return (
    <View className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
     <View className="flex-row justify-between items-center border-b-[0.5px] border-gray-400/20 pb-2">

        <Text className="text-blue-600 font-heading">
          Security Specialist1
        </Text>

        <View className="bg-blue-600 px-3 py-1 rounded-full">
          <Text className="text-white text-xs font-heading">
            REQ-2026-14385
          </Text>
        </View>
      </View>

      <View className="flex-row  justify-between gap-6 mt-3">
        <View className="flex-row items-center gap-2">
          <Ionicons name="calendar-outline" size={14} color="#6B7280" />
          <Text className="text-xs text-gray-500">14/5/2026</Text>
        </View>

        <View className="flex-row items-center gap-2">
          <Ionicons name="time-outline" size={14} color="#6B7280" />
          <Text className="text-xs text-gray-500">19:38 LT</Text>
        </View>
      </View>
    </View>
  );
};

export default BookingInfoCard;
