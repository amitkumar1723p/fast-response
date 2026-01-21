import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function NotesForTechnician({ value, onChangeText }) {
  return (
    <View className="border border-gray-200 rounded-xl p-4 mt-4 bg-white">
      <Text className="font-heading mb-2">Notes for technician</Text>

      {/* ✅ TEXTAREA */}
      <TextInput
        multiline
        value={value}
        onChangeText={onChangeText}
        scrollEnabled
        numberOfLines={4}
        placeholder="Fan making noise near regulator"
        placeholderTextColor="#9CA3AF"
        textAlignVertical="top"   // 🔥 IMPORTANT (Android)
        className="border border-gray-200 rounded-lg p-3 text-sm text-gray-800 min-h-[96px]"
      />

      {/* Add photo */}
      <TouchableOpacity className="flex-row items-center mt-3">
        <Ionicons name="image-outline" size={16} color="#2563EB" />
        <Text className="text-blue-600 text-sm ml-2">
          Add photo (optional)
        </Text>
      </TouchableOpacity>

      <Text className="text-xs text-gray-400 mt-1">
        Helps technician come prepared
      </Text>
    </View>
  );
}
