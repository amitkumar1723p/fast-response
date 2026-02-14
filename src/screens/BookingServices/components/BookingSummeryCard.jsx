import { View, Text } from "react-native";
import React from "react";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function BookingSummaryCard({
  ServiceDetails = {},
  technician = {},
  date,
  time,
  serviceType,
}) {

 { console.log(ServiceDetails ,"")}
   
  return (
    <View className="border border-gray-200 rounded-xl p-4 bg-white">
      {/* 🔹 Service Title */}
      <Text className="font-heading text-base mb-3">
       Service -  {serviceType ||  ""}
      </Text>

      {/* 🔹 Date & Time */}
      <View className="flex-row items-center mb-2">
        <Ionicons name="calendar-outline" size={14} color="#6B7280" />
        <Text className="ml-2 text-sm text-gray-700">
          {date && time ? `${date} · ${time}` : "Date & time not selected"}
        </Text>
      </View>

      {/* 🔹 Technician */}
      <View className="flex-row items-center mb-2">
        <Ionicons name="person-outline" size={14} color="#6B7280" />
        <Text className="ml-2 text-sm text-gray-700">
          {technician?.firstName
            ? `${technician.firstName} ${technician?.lastName || ""}`
            : "Technician not selected"}
        </Text>

        {/* {technician?.ratings !== undefined && (
          <View className="flex-row items-center ml-2">
            <Ionicons name="star" size={12} color="#FACC15" />
            <Text className="ml-1 text-xs text-gray-700">
              {technician.ratings || 0}
            </Text>
          </View>
        )} */}
      </View>

      {/* 🔹 Address (static for now) */}
      {/* <View className="flex-row items-center">
        <Ionicons name="location-outline" size={14} color="#6B7280" />
        <Text className="ml-2 text-sm text-gray-700">
          Home Address
        </Text>
      </View> */}
    </View>
  );
}
