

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
const CARD_WIDTH = 150;
const RANK_SPACE = 42; // 👈 number ke liye fixed space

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
        contentContainerStyle={{ paddingLeft: 24, paddingRight: 12 }}
        // renderItem={({ item, index }) => (
        //   <View style={{ width: CARD_WIDTH }} className="mr-[16px]">
        //     <View className="relative">

        //       {/* 🔥 BIG RANK NUMBER (BACKGROUND) */}
        //       <Text
        //         className="absolute -left-3 -top-6 text-[72px] font-extrabold text-gray-200"
        //         style={{ zIndex: 0 }}
        //       >
        //         {index + 1}
        //       </Text>

        //       {/* CARD */}
        //       <View
        //         className="bg-white rounded-[16px] p-3"
        //         style={{
        //           elevation: 4, // android shadow
        //           shadowColor: '#000',
        //           shadowOpacity: 0.08,
        //           shadowRadius: 8,
        //           shadowOffset: { width: 0, height: 4 },
        //           zIndex: 1,
        //         }}
        //       >
        //         {/* IMAGE */}
        //         <View className="h-[80px] bg-gray-100 rounded-[12px] mb-3 overflow-hidden">
        //           <Image
        //             source={SERVICE_IMAGES[item]}
        //             resizeMode="cover"
        //             className="w-full h-full"
        //           />
        //         </View>

        //         {/* SERVICE NAME */}
        //         <Text
        //           numberOfLines={2}
        //           className="text-[13px] font-semibold text-gray-800 text-center"
        //         >
        //           {item}
        //         </Text>

        //         {/* SUBTEXT */}
        //         <Text className="text-[11px] text-gray-500 text-center mt-1">
        //           Popular service
        //         </Text>
        //       </View>
        //     </View>
        //   </View>
        // )}
        // renderItem={({ item, index }) => (
        //   <View style={{ width: CARD_WIDTH }} className="mr-[20px]">
        //     <View className="relative">

        //       {/* 🔥 BIG RANK NUMBER (BEHIND CARD) */}
        //       <Text
        //         style={{
        //           position: 'absolute',
        //           left: -8,
        //           top: -10,
        //           fontSize: 76,
        //           fontWeight: '900',
        //           color: '#E5E7EB', // gray-200
        //           zIndex: 0,
        //         }}
        //       >
        //         {index + 1}
        //       </Text>

        //       {/* CARD */}
        //       <View
        //         style={{
        //           marginLeft: 18, // 👈 THIS IS IMPORTANT
        //           zIndex: 1,
        //           elevation: 4,
        //           shadowColor: '#000',
        //           shadowOpacity: 0.08,
        //           shadowRadius: 8,
        //           shadowOffset: { width: 0, height: 4 },
        //         }}
        //         className="bg-white rounded-[16px] p-3"
        //       >
        //         {/* IMAGE */}
        //         <View className="h-[80px] bg-gray-100 rounded-[12px] mb-3 overflow-hidden">
        //           <Image
        //             source={SERVICE_IMAGES[item]}
        //             resizeMode="cover"
        //             className="w-full h-full"
        //           />
        //         </View>

        //         {/* SERVICE NAME */}
        //         <Text
        //           numberOfLines={2}
        //           className="text-[13px] font-semibold text-gray-800 text-center"
        //         >
        //           {item}
        //         </Text>

        //         <Text className="text-[11px] text-gray-500 text-center mt-1">
        //           Popular service
        //         </Text>
        //       </View>
        //     </View>
        //   </View>
        // )}
        renderItem={({ item, index }) => (
          <View
            style={{ width: CARD_WIDTH + RANK_SPACE }}
            className="mr-[20px]  pb-3"
          >
            <View className="relative">

              {/* 🔥 BIG BACKGROUND RANK */}
              <Text
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 12,
                  fontSize: 84,
                  fontWeight: '900',
                  color: '#E5E7EB',
                  lineHeight: 84,
                }}
              >
                {index + 1}
              </Text>

              {/* CARD */}
              <View
                style={{
                  marginLeft: RANK_SPACE,
                  elevation: 5,
                  shadowColor: '#000',
                  shadowOpacity: 0.1,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 6 },
                }}
                className="bg-white rounded-[20px] px-4 py-4"
              >
                {/* IMAGE */}
                <View className="h-[96px] bg-gray-100 rounded-[16px] mb-4 overflow-hidden">
                  <Image
                    source={SERVICE_IMAGES[item]}
                    resizeMode="cover"
                    className="w-full h-full"
                  />
                </View>

                {/* TITLE */}
                <Text className="text-[14px] font-semibold text-gray-900 text-center">
                  {item}
                </Text>

                {/* SUBTEXT */}
                <Text className="text-[12px] text-gray-500 text-center mt-1">
                  Popular service
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};




export default RankedTrendingRow;
