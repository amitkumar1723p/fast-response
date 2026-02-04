import React from 'react';
import { View, Text } from 'react-native';

const AdditionalOfferCard = () => {
  return (
    <View className="px-[20px] mt-4">
      
      <View className="bg-[#F6F6F6] rounded-[14px] overflow-hidden">
        
        {/* CONTENT */}
        <View className="py-[12px] px-[16px]">
          
          {/* TITLE */}
          <Text className="text-center text-[15px] font-bold text-[#E53935]">
            ADDITIONAL 15% OFF
          </Text>

          {/* SUB TITLE */}
          <Text className="text-center text-[13px] text-gray-600 mt-[4px] leading-[18px]">
            Use <Text className="text-[#E53935] font-semibold">LUXE15</Text> when
            you shop for ₹15,000 or more
          </Text>

        </View>

        {/* BOTTOM RED STRIP */}
        <View className="h-[5px] bg-[#E53935]" />
      </View>
    </View>
  );
};

export default AdditionalOfferCard;
