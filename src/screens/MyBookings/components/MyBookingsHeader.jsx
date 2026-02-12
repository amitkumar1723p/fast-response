import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const MyBookingsHeader = ({ onClose ,workLength }) => {
  return (
    <View className="px-4 pt-3 pb-4 rounded-b-3xl">
      <View className="flex-row items-center justify-between">
        
        {/* 🔔 Notification */}
        <TouchableOpacity className="relative">
          <Ionicons name="notifications-outline" size={22} color="black" />
          <View className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full" />
        </TouchableOpacity>

        {/* Title */}
        <Text className="text-black font-heading text-lg">
          My Bookings {workLength}
        </Text>

        {/* ❌ Close */}
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MyBookingsHeader;
