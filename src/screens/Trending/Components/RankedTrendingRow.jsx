

// screens/Trending/Components/TrendingRow.js

import React from 'react';
import { View, Text, FlatList, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'
import Automobile from '../Components/images/Automobile.jpeg'
import Carpentry from '../Components/images/carpentry.jpeg'
import Construction from '../Components/images/construction.jpeg'
 
import Fabrication from '../Components/images/fabrication.jpeg'
import HVAC from '../Components/images/HVAC.jpeg'
import Interior from '../Components/images/interior.jpeg'
import Security from '../Components/images/Security.jpeg'
import Electric from '../Components/images/electric.jpeg'
import Plumber from '../Components/images/plumber.jpeg'
/* 🔥 SERVICE BASED TRENDING (NO API) */
const TRENDING_SERVICES = [
  'Electrical',
  'Plumbing',
  'Carpentry',
  'Automobile',
  'Security',
  'HVAC',
  'Fabrication',
  'Interior',
  'Construction',
];
 

// 🔥 SERVICE IMAGES MAP
const SERVICE_IMAGES = {
  Electrical: Electric,
  Plumbing: Plumber, // agar plumbing image nahi hai to temp same rakh lo
  Carpentry: Carpentry,
  Automobile: Automobile,
  Security: Security,
  HVAC: HVAC,
  Fabrication: Fabrication,
  Interior: Interior,
  Construction: Construction,
};
const CARD_WIDTH = 140;

const RankedTrendingRow = ({ title = 'Trending in your city' }) => {
  return (
    <View className="mt-6">

      {/* TITLE */}
      <Text className="text-[18px] font-semibold text-gray-900 px-[24px] mb-4">
        {title}
      </Text>

      <FlatList
        data={TRENDING_SERVICES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}

        /* 🔥 spacing fix (no cut) */
        contentContainerStyle={{
          paddingLeft: 24,
          paddingRight: 12,
        }}

        renderItem={({ item, index }) => (
          <View style={{ width: CARD_WIDTH }} className="mr-[16px]">

            {/* CARD */}
            <View className="bg-white rounded-[14px] p-3">

              {/* RANK BADGE */}
              <View className="s-top-2 -left-2 z-10">
                <View className="w-[26px] h-[26px] rounded-full bg-red-500 items-center justify-center">
                  <Text className="text-white text-[12px] font-bold">
                    {index + 1}
                  </Text>
                </View>
              </View>

              {/* ICON PLACEHOLDER */}
              <View className="h-[80px] bg-gray-100 rounded-[10px] mb-3 overflow-hidden">
                <Image
                  source={SERVICE_IMAGES[item]}
                  resizeMode="cover"
                  className="w-full h-full"
                />
              </View>


              {/* SERVICE NAME */}
              <Text
                numberOfLines={2}
                className="text-[13px] font-semibold text-gray-800 text-center"
              >
                {item}
              </Text>

              {/* SUBTEXT */}
              <Text className="text-[11px] text-gray-500 text-center mt-1">
                Popular service
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default RankedTrendingRow;
