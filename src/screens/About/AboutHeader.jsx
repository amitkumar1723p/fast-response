import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const AboutHeader = ({ title }) => {
  const navigation = useNavigation();

  return (
    <SafeAreaView edges={["top"]} className="bg-white">
      <View className="flex-row items-center px-4 py-3 border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </TouchableOpacity>

        <Text className="flex-1 text-center font-heading text-base text-gray-900">
          {title}
        </Text>

        <View className="w-6" />
      </View>
    </SafeAreaView>
  );
};


export default AboutHeader;
