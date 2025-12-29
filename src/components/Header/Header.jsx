import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Ionicons";

const Header = () => {
  return (
    <SafeAreaView className="bg-blue-600 h-[143px] px-[24px] rounded-bl-[16px] rounded-br-[16px]">
      <View className=" flex-row  justify-between rounded-b-[28px] bg-blue-600 mt-0">
        
        <View className="flex-row  flex-1">
          <Icon name="location-outline" size={22} color="white" />

          <View className="ml-2">
            <Text className="text-white text-[15px] font-[400] font-bold">
              Plot no. 96
            </Text>
            <Text className="text-blue-100 text-[13px] mt-[2px]">
              Najafgarh, New Delhi-43
            </Text>
          </View>
        </View>


        <View className="flex-row ">
          <TouchableOpacity className="ml-4 mt-[3px] items-center">
            <Icon
              name="notifications-outline"
              size={22}
              color="white"
            />
          </TouchableOpacity>

          <TouchableOpacity className="ml-4">
            <Icon
              name="person-circle-outline"
              size={28}
              color="white"
            />
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
};

export default Header;
