import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { getUser, removeAuth } from "../../../utils/authStorage";

export default function TechnicianProfileCard() {

  const user = getUser();

  if (!user) return null;

  const fullName = `${user.firstName || ""} ${user.lastName || ""}`;

  return (
    <View className="bg-white mx-4 mt-4 p-4 rounded-2xl shadow-md flex-row items-center justify-between">

      {/* 🔹 LEFT SECTION (Avatar + Info) */}
      <View className="flex-row items-center flex-1">

        {/* 🔥 AVATAR */}
        <View className="w-12 h-12 rounded-full bg-indigo-100 items-center justify-center mr-3">
          <Text className="text-indigo-600 font-bold text-lg">
            {fullName?.charAt(0)}
          </Text>
        </View>

        {/* 🔥 USER DETAILS */}
        <View className="flex-1">

          <Text className="text-[15px] font-heading">
            {fullName}
          </Text>

          <View className="flex-row items-center mt-1">
            <Ionicons name="mail-outline" size={12} color="gray" />
            <Text className="text-gray-500 text-[11px] ml-1">
              {user.email}
            </Text>
          </View>

          <View className="flex-row items-center mt-1">
            <Ionicons name="call-outline" size={12} color="gray" />
            <Text className="text-gray-500 text-[11px] ml-1">
              {user.phone}
            </Text>
          </View>

        </View>
      </View>

      {/* 🔹 LOGOUT BUTTON */}
      <TouchableOpacity
        onPress={async () => {
          await removeAuth();
        }}
        className="bg-red-50 px-3 py-2 rounded-lg flex-row items-center"
      >
        <Ionicons name="log-out-outline" size={14} color="#DC2626" />
        <Text className="text-red-600 text-[11px] ml-1 font-semibold">
          Logout
        </Text>
      </TouchableOpacity>

    </View>
  );
}
