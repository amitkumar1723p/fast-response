 

// screens/Trending/Components/TrendingRow.js

import React from 'react';
import { View, Text, FlatList } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'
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
const SERVICE_ICONS = {
  Electrical: 'flash-outline',
  Plumbing: 'water-outline',
  Carpentry: 'hammer-outline',
  Automobile: 'car-outline',
  Security: 'shield-checkmark-outline',
  HVAC: 'thermometer-outline',
  Fabrication: 'construct-outline',
  Interior: 'home-outline',
  Construction: 'business-outline',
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
           <View className="h-[80px] bg-gray-100 rounded-[10px] mb-3 items-center justify-center">
  <Ionicons
    name={SERVICE_ICONS[item] || 'apps-outline'}
    size={34}
    color="#2563EB"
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
