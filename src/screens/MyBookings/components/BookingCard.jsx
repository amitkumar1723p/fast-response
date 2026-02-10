import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { getStatusStyle } from '../utils/bookingHelpers';
import { navigate } from '../../../navigation/navigationService';
import useDateTimeFormatter from '../../../hooks/useDateTimeFormatter';

const BookingCard = ({ item, numColumns }) => {
  const status = getStatusStyle(item.status);
  const firstLetter = item.serviceType?.charAt(0) ?? 'F';
   const { formatDate, formatTime } = useDateTimeFormatter();


    
  return (


    // <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
    <View
      className="bg-white rounded-2xl p-4 mb-4 "
      style={{
        width: numColumns > 1 ? '98%' : '100%', // 👈 COLUMN GAP SAFE
        borderWidth: 1,
        borderColor: '#E5E7EB', // light gray border (same as image)
        // shadowColor: '#000',    // iOS shadow
        // shadowOffset: { width: 0, height: 2 },
        // shadowOpacity: 0.09,
        // shadowRadius: 6,
        // elevation: 1,           // Android shadow
      }}
    >

      {/* 🔹 Top Row */}
      <View className="flex-row justify-between items-start">
        <View className="flex-row items-center gap-3">

          {/* Blue Icon Box */}
          <View className="h-10 w-10 rounded-xl bg-blue-600 items-center justify-center">
            <Text className="text-white font-heading text-lg">
              {firstLetter}
            </Text>
          </View>

          {/* Token + Service */}
          <View>
            <Text className="font-heading text-sm">
              {item.token}
            </Text>
            <Text className="text-xs text-gray-500">
              {item.serviceType}
            </Text>
          </View>
        </View>

        {/* 3 dots */}
        <Ionicons
          name="ellipsis-vertical"
          size={18}
          color="#9CA3AF"
        />
      </View>

      {/* 🔹 Status */}
      <View className={`self-start mt-3 px-3 py-1 rounded-full ${status.bg}`}>
        <Text className={`text-xs ${status.text}`}>
          {status.label}
        </Text>
      </View>
  { console.log()}
      {/* 🔹 Date & Time */}
      <View className="flex-row items-center gap-4 mt-3">
        <View className="flex-row items-center gap-1">
          <Ionicons name="calendar-outline" size={14} color="#9CA3AF" />
          <Text className="text-xs text-gray-500">
            
            {
              formatDate(item?.date)
            }
          </Text>
        </View>

        {/* <View className="flex-row items-center gap-1">
          <Ionicons name="time-outline" size={14} color="#9CA3AF" />
          <Text className="text-xs text-gray-500">
          {
              formatTime(item?.createdAt)
            }
          </Text>
        </View> */}
      </View>

      {/* 🔹 Progress */}
      <View className="mt-3">
        <View className="flex-row justify-between mb-1">
          <Text className="text-xs text-gray-400">
            12 hours elapsed
          </Text>
          <Text className="text-xs font-heading">
            {status.progress}
          </Text>
        </View>

        <View className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <View
            className="h-full bg-blue-600"
            style={{ width: status.progress }}
          />
        </View>
      </View>


      {/* 🔹 CTA */}
      <TouchableOpacity className="bg-blue-600 py-3 rounded-xl mt-4" onPress={() => {
        // navigate('booking-details', {
        //   workId: item.id, technicianId: item?.assignedTechnician?.technicianId
        // })
        navigate('booking-details', {
          workId: item.id, technicianId: item?.assignedTechnician?.technicianId, bookingData: item
        })
      }}>
        <Text className="text-white font-heading text-center">
          Explore Service  →
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default BookingCard;
