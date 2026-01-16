import React from 'react';
import { View, Text } from 'react-native';

const EmptyBookings = () => {
  return (
    <View className="flex-1 items-center justify-center px-6">
      <Text className="font-heading text-xl mb-2">
        No Bookings Yet
      </Text>
      <Text className="text-gray-500 text-center font-body">
        You haven’t booked any service yet.  
        Start exploring services now.
      </Text>
    </View>
  );
};

export default EmptyBookings;
