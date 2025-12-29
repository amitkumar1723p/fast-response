import React from "react";
import { View, TextInput } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const TopSearchBar = () => {
  return (
    <View className="px-[24px] -mt-[24px] pb-[2px]">
      <View className="flex-row items-center bg-white rounded-xl px-4 h-[52px] shadow-md ">
        <Icon
          name="search-outline"
          size={22}
          color="#9CA3AF"
        />

        <TextInput
          placeholder="Search for 'AC repair'"
          placeholderTextColor="#9CA3AF"
          className="ml-3 flex-1 text-[15px] text-gray-800"
          returnKeyType="search"
        />
      </View>
    </View>
  );
};

export default TopSearchBar;
