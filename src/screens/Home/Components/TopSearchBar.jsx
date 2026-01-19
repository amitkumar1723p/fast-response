import React from "react";
import { View, TextInput, Pressable } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { navigate } from "../../../navigation/navigationService";
import { useRoute } from "@react-navigation/native";

const TopSearchBar = () => {
  const goToSearch = () => {
    navigate("search-screen");
  };
  const route = useRoute(); // 👈 yahan se screen milegi
  const screenName = route.name;
    console.log(screenName ,"screenName")
  return (
    <View className={`px-6  ${screenName=="HomeTab" ? "-mt-6":""}`}>
      <Pressable
        onPress={goToSearch}
        className="flex-row items-center bg-white rounded-[14px] px-4 h-[48px]
          border border-gray-200
          shadow-black/10 shadow-md
        "
      >
        <Icon name="search-outline" size={20} color="#9CA3AF" />

        {/* 🔹 Fake Input */}
        <TextInput
          pointerEvents="none"
          editable={false}
          placeholder="Search for 'AC repair'"
          placeholderTextColor="#9CA3AF"
          className="ml-3 flex-1 text-[14px] text-gray-800"
        />
      </Pressable>
    </View>
  );
};

export default TopSearchBar;
