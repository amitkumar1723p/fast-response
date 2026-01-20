import { View, Text } from "react-native";
import React from "react";
import Ionicons from "react-native-vector-icons/Ionicons";

const BookingSummaryCard = () => {
  return (
    <View className="border border-gray-200 rounded-xl p-4 bg-white">
      {/* Title */}
      <Text className="font-heading text-base mb-3">
        Electrician – Fan Repair
      </Text>

      {/* Date & Time */}
      <View className="flex-row items-center mb-2">
        <Ionicons
          name="calendar-outline"
          size={14}
          color="#6B7280"
        />
        <Text className="ml-2 text-sm text-gray-700">
          Wed 14 · 11:00–12:00
        </Text>
      </View>

      {/* Technician */}
      <View className="flex-row items-center mb-2">
        <Ionicons
          name="person-outline"
          size={14}
          color="#6B7280"
        />
        <Text className="ml-2 text-sm text-gray-700">
          Rahul Sharma
        </Text>

        <View className="flex-row items-center ml-2">
          <Ionicons name="star" size={12} color="#FACC15" />
          <Text className="ml-1 text-xs text-gray-700">
            4.9
          </Text>
        </View>
      </View>

      {/* Address */}
      <View className="flex-row items-center">
        <Ionicons
          name="location-outline"
          size={14}
          color="#6B7280"
        />
        <Text className="ml-2 text-sm text-gray-700">
          Home Address
        </Text>
      </View>
    </View>
  );
};

export default BookingSummaryCard;
