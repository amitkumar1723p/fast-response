import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function TotalPaymentCard() {
  return (
    <View className="border border-gray-200 rounded-xl p-4 mt-4 bg-white">
      <TouchableOpacity
        activeOpacity={0.8}
        className="flex-row items-center justify-between"
      >
        {/* Left */}
        <View className="flex-row items-center">
          <Text className="font-heading text-base">
            Total: ₹317
          </Text>

          <View className="flex-row items-center ml-3">
            <Ionicons
              name="checkmark-circle"
              size={14}
              color="#16A34A"
            />
            <Text className="text-green-600 text-xs ml-1">
              No hidden charges
            </Text>
          </View>
        </View>

        {/* Right Icon */}
        <Ionicons
          name="chevron-down"
          size={18}
          color="#6B7280"
        />
      </TouchableOpacity>
    </View>
  );
}
