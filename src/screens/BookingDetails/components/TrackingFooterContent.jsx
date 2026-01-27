 
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
  import { useNavigation } from '@react-navigation/native';
import { navigate } from '../../../navigation/navigationService';
const TrackingFooterContent = ({workId ,technicianId}) => {
     console.log(workId ,"workId" ,technicianId ,"technicianId")
  const insets = useSafeAreaInsets(); // 👈 bottom safe area
  return (
    <View className="px-5"

      style={{
        paddingBottom: 16 + insets.bottom, // 🔥 SAFE AREA FIX
      }}
    >

      {/* ETA + Distance */}

      <View className="flex-row items-center justify-between mb-4">
        <View>
          <Text className="text-[11px] text-gray-400 uppercase tracking-wider">
            Estimated Arrival
          </Text>
          <Text className="font-heading text-2xl mt-1">
            15 mins
          </Text>
        </View>

        {/* Divider */}
        <View className="h-10 w-[1px] bg-gray-200" />

        <View>
          <Text className="text-[11px] text-gray-400 uppercase tracking-wider">
            Distance
          </Text>
          <Text className="font-heading text-2xl mt-1 text-right">
            2.5 km
          </Text>
        </View>
      </View>

      {/* CTA */}
      <TouchableOpacity

  onPress={() => navigate("tracking-map-full", { workId ,technicianId })}
        activeOpacity={0.85}
        className="bg-blue-600 py-4 rounded-2xl flex-row items-center justify-center gap-2"
      >
        <Text className="text-white font-heading text-base">
          View Full Journey Details
        </Text>
        <Ionicons name="chevron-forward" size={18} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default TrackingFooterContent;


 