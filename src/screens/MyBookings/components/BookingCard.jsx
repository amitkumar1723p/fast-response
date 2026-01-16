import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { formatBookingDate, getStatusStyle } from '../components/utils/bookingHelpers';

const BookingCard = ({ item }) => {
  const statusStyle = getStatusStyle(item.status);

  return (
    <View className="bg-white rounded-2xl p-4 mb-4 w-full md:w-[48%] lg:w-[32%] shadow-sm">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-2">
        <Text className="font-heading text-base">
          {item.token}
        </Text>

        <View className={`px-3 py-1 rounded-full ${statusStyle.bg}`}>
          <Text className={`text-xs ${statusStyle.text}`}>
            {statusStyle.label}
          </Text>
        </View>
      </View>

      {/* Service */}
      <Text className="font-body text-gray-600 mb-1">
        {item.serviceType}
      </Text>

      {/* Date */}
      <Text className="text-xs text-gray-400 mb-3">
        {formatBookingDate(item.createdAt)}
      </Text>

      {/* Progress */}
      <View className="h-2 bg-gray-200 rounded-full overflow-hidden mb-3">
        <View
          className="h-full bg-blue-600"
          style={{ width: statusStyle.progress }}
        />
      </View>

      {/* CTA */}
      <TouchableOpacity className="bg-blue-600 py-3 rounded-xl">
        <Text className="text-white text-center font-heading">
          Explore Service →
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default BookingCard;
