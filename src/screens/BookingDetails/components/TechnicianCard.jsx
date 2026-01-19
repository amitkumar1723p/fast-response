// components/TechnicianCard.js
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const TechnicianCard = () => {
  return (
    <View className="bg-white rounded-2xl p-4 border border-gray-200 flex-row items-center justify-between">
      <View>
        <Text className="font-heading text-base">
          Lead Technician
        </Text>
        <Text className="text-gray-500 text-sm">
          Security Specialist
        </Text>

        <View className="flex-row gap-3 mt-3">
          <TouchableOpacity className="bg-blue-600 px-4 py-2 rounded-xl flex-row items-center gap-2">
            <Ionicons name="call" size={14} color="#fff" />
            <Text className="text-white text-sm font-heading">
              Call
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-gray-100 px-4 py-2 rounded-xl flex-row items-center gap-2">
            <Ionicons name="chatbubble-outline" size={14} />
            <Text className="text-sm font-heading">
              Message
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Image
        source={{ uri: 'https://i.pravatar.cc/100' }}
       className="h-16 w-16 rounded-[10px] border border-rose-200"
      />
    </View>
  );
};

export default TechnicianCard;
