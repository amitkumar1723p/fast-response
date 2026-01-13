import React from "react";
import { View, Text } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const SubServiceHeader = ({ title }) => {
  // 🔹 Icon mapping (title ke basis pe)
  const iconMap = {
    Electrician: "flash-outline",
    Plumber: "water-outline",
    AC: "snow-outline",
    Cleaning: "brush-outline",
    Default: "construct-outline",
  };

  // choose icon based on title
  const iconName =
    iconMap[title] || iconMap["Default"];

  return (
    <View className="flex-row items-center mb-4">
      <Icon name={iconName} size={22} color="#2563EB" />
      <Text className="ml-2 text-lg font-heading text-gray-900">
        {title} Services
      </Text>
    </View>
  );
};

export default SubServiceHeader;
