import React from "react";
import { View, Text } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const TechnicianTrackingHeader = ({ service, date, time }) => {

  return (
    <View className="bg-white mx-4 mt-3 rounded-2xl p-4 border border-blue-100">

      <View className="flex-row justify-between mb-2">

        <View className="flex-row items-center">
          <Ionicons name="shield-checkmark" size={18} color="#2563EB"/>
          <Text className="ml-2 font-heading text-blue-600">
            {service}
          </Text>
        </View>

        <Text className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs">
          ACTIVE
        </Text>

      </View>

      <View className="flex-row justify-between">
        <Text className="text-gray-500 text-sm">
          {date}
        </Text>

        <Text className="text-gray-500 text-sm">
          {time}
        </Text>
      </View>

    </View>
  );
};

export default TechnicianTrackingHeader;
