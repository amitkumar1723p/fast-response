import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import { navigate } from '../../../navigation/navigationService';

const ServicePromoBanner = () => {
  return (
    <View className="px-[24px] mt-8 mb-6">
      
      {/* BACKGROUND IMAGE */}
      <ImageBackground
        source={{
            uri: 'https://images.unsplash.com/photo-1621905252472-943afaa20e20',
        }}
        className="h-[260px] rounded-[18px] overflow-hidden"
        resizeMode="cover"
      >
        {/* DARK OVERLAY */}
        <View className="absolute inset-0 bg-black/30" />

        {/* WHITE INFO CARD */}
        <View className="absolute left-4 right-4 bottom-4 bg-white rounded-[16px] px-4 py-4">
          
          {/* SMALL TEXT */}
          <Text className="text-[11px] text-gray-500 mb-1">
            Explore endless
          </Text>

          {/* TITLE */}
          <Text className="text-[15px] font-bold text-gray-900 leading-[20px]">
            service Scenarios
          </Text>

          {/* DESCRIPTION */}
          <Text className="text-[13px] text-gray-600 mt-2 leading-[18px]">
            Expert Repairs + Furniture Upgrade + $200 Factory-Grade Setup
          </Text>

          {/* META */}
          <Text className="text-[11px] text-gray-400 mt-2">
            at 1.0k Customers within at Delhi-NCR
          </Text>

          
           <TouchableOpacity onPress={()=>{
            navigate('Categories')
           }} >
{/* BUTTON */}
          <View className="mt-3 bg-[#2563EB] self-start px-4 py-2 rounded-[8px]">
            <Text className="text-white text-[13px] font-semibold">
              Book Now
            </Text>
          </View>

           </TouchableOpacity>

          
        </View>
      </ImageBackground>
    </View>
  );
};

export default ServicePromoBanner;
