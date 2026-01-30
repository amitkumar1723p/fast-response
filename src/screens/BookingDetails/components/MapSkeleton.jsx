import React from "react";
import { View, Text, ActivityIndicator } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function MapSkeleton() {
  return (
    <View className="flex-1 bg-gray-200 justify-center items-center">
      {/* Map Icon */}
      <Ionicons name="map-outline" size={52} color="#9CA3AF" />

      {/* Loading Spinner */}
      <ActivityIndicator
        size="large"
        color="#2563EB"
        style={{ marginTop: 16 }}
      />

      {/* Text */}
      <Text className="text-gray-600 mt-3 font-semibold">
        Loading map...
      </Text>

      <Text className="text-gray-400 text-xs mt-1">
        Fetching live technician location
      </Text>
    </View>
  );
}
