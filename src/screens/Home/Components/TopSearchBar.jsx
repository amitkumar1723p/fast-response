import React from "react";
import { View, TextInput } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const TopSearchBar = () => {
  return (
    <View className="px-6 -mt-6">
      <View className="flex-row items-center bg-white rounded-[14px] px-4 h-[48px]
        border border-gray-200
        shadow-black/10 shadow-md
      ">
        <Icon
          name="search-outline"
          size={20}
          color="#9CA3AF"
        />

        <TextInput
          placeholder="Search for 'AC repair'"
          placeholderTextColor="#9CA3AF"
          className="ml-3 flex-1 text-[14px] text-gray-800"
          returnKeyType="search"
        />
      </View>
    </View>
  );
};

export default TopSearchBar;
