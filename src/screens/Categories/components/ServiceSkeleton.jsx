import React from "react";
import { View, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width > 600 ? "30%" : "48%"; // tab vs phone

const ServiceSkeleton = () => {
  return (
    <View
      className="bg-white rounded-2xl shadow-sm overflow-hidden"
      style={{ width: CARD_WIDTH }}
    >
      {/* image */}
      <View className="w-full h-28 bg-gray-200" />

      {/* text */}
      <View className="p-3">
        <View className="h-4 bg-gray-200 rounded mb-2" />
        <View className="h-3 bg-gray-200 rounded w-1/2 mb-3" />

        <View className="h-8 bg-gray-300 rounded-full" />
      </View>
    </View>
  );
};

export default ServiceSkeleton;
