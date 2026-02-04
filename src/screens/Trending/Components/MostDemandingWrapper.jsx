import React from 'react';
import { View, Text } from 'react-native';
  import MostBookedSection from '../../Home/Components/MostBooked';
const MostDemandingWrapper = () => {
  return (
    <View className="mt-8">
      
      {/* SMALL CAPTION */}
      <Text className="text-[11px] text-gray-500 text-center tracking-widest">
        ALL EYES ON OUR
      </Text>

      {/* MAIN TITLE */}
      <Text className="text-[18px] font-bold text-gray-900 text-center mt-1">
        MOST DEMANDING SERVICES
      </Text>

      {/* SUB TITLE */}
      <Text className="text-[12px] text-gray-500 text-center mt-1 mb-4">
        Top Rated services by customers
      </Text>

      {/* SAME MOST BOOKED LIST */}
   <MostBookedSection
   trendingScreen ={true}
         
      />
    </View>
  );
};

export default MostDemandingWrapper;
