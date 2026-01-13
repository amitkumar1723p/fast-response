import React from 'react';
import { View, Text, Dimensions } from 'react-native';

import Building from '../assets/Icon/university-building.svg';
import HighQuality from '../assets/Icon/high-quality 1.svg';
import ProfessionalServices from '../assets/Icon/professional-services.svg';
import Badge from '../assets/Icon/badge1.svg';

import FirstCurve from '../assets/Icon/firstCurve.svg';
import SecondCurve from '../assets/Icon/SecondCurve.svg';
import ThirdCurve from '../assets/Icon/ThirdCurve.svg';

const { width } = Dimensions.get('window');

const MilestoneSection = () => {
  return (
    <View className="bg-white pt-16 pb-20 items-center relative overflow-hidden">
    
      <Text className="text-[#00C471] font-bold text-[13px]  ">
        Milestone Booking
      </Text>

     
      <View className=" top-[0] w-full z-0 relative">
      
        <View
          className="absolute"
          style={{ left: 10, top: 8, transform: [{ rotate: '22deg' }], }}
        >
          <FirstCurve width={70} height={55} />
        </View>

        <View
          className="absolute"
          style={{
            left: 40,
            top: 0,
            transform: [{ rotate: '-22deg' }],
          }}
        >
          <SecondCurve width={190} height={80} />
        </View>

        <View
          className="absolute"
          style={{
            right: 40,
            top: 0,
            transform: [{ rotate: '22deg' }],
          }}
        >
          <ThirdCurve width={210} height={75} />
        </View>
      </View>

      {/* 🔹 Icons */}
      <View className="flex-row justify-between w-full px-12 z-10">
        <MilestoneItem Icon={HighQuality} />

        <View className="mt-8">
          <MilestoneItem Icon={ProfessionalServices} />
        </View>

        <MilestoneItem Icon={Badge} />
      </View>

      <View className="mt-[14px] items-center">
        <Text className="text-[30px] font-extrabold text-gray-900 leading-[36px]">
          Tick Karo,
        </Text>
        <Text className="text-[30px] font-extrabold text-gray-900 leading-[36px]">
          Book Karo!
        </Text>

        <View className="flex-row items-center mt-3">
          <View className="flex flex-col gap-[2px]">
            <View className="w-10 h-[2.5px] bg-[#FF9933]" />
            <View className="w-10 h-[2.5px] bg-[#E8E8E8]" />
            <View className="w-10 h-[2.5px] bg-[#138808]" />
          </View>

          <Text className="mx-3 text-[12px] font-bold tracking-[3px] text-[#00C4716B]">
            INDIANS BRAND
          </Text>

          <View className="flex flex-col gap-[2px]">
            <View className="w-10 h-[2.5px] bg-[#FF9933]" />
            <View className="w-10 h-[2.5px] bg-[#E8E8E8]" />
            <View className="w-10 h-[2.5px] bg-[#138808]" />
          </View>
        </View>
      </View>

      
      <View className="mt-10 w-full opacity-80">
        <Building width="100%" height={210} />
      </View>
    </View>
  );
};

const MilestoneItem = ({ Icon }) => {
  return (
    <View className="w-[52px] h-[52px] rounded-2xl bg-white border border-[#5463FF4D] items-center justify-center shadow-xl">
      <Icon width={24} height={24} />
    </View>
  );
};

export default MilestoneSection;
