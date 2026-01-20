// src/screens/BookingDetails/BookingDetailsScreen.js
import React, { useEffect, useRef, useState } from 'react';
import { View, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import TrackingHeader from './components/TrackingHeader';

import TechnicianCard from './components/TechnicianCard';

import TrackingStatusStepper from './components/TrackingStatusStepper';

import TrackingMapPlaceholder from './components/TrackingMapPlaceholder';



import CommonBottomSheet from '../../components/BottomSheet/CustomBottomSheet'
import BookingFooterContent from './components/TrackingFooterContent'
import { Dimensions } from 'react-native';
const BookingDetailsScreen = () => {
  const sheetRef = useRef(null);
  useEffect(() => {
    sheetRef.current?.open();
  }, []);
 


  const { width } = Dimensions.get('window');
  const isTablet = width >= 768;

  const MIN_PADDING = isTablet ? 200 : 150;
  const BASE_HEIGHT = 590;
  const [sheetPadding, setSheetPadding] = useState(MIN_PADDING);

  
  return (
    <>
      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />
      {/* Top safe area */}
      <SafeAreaView edges={['top']} className="bg-[#2563EB]" />
      <SafeAreaView className="flex-1 bg-gray-100" edges={['left', 'right', 'bottom']}>

        <ScrollView

          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: sheetPadding  , // 🔥 VERY IMPORTANT
          }}
        >

          <TrackingHeader />

          <View className="px-4 mt-4 gap-4">

            <TechnicianCard />
            <TrackingStatusStepper />
            <TrackingMapPlaceholder />
          </View>


        </ScrollView>


      </SafeAreaView>
      {/* 🔥 COMMON BOTTOM SHEET */}
      <CommonBottomSheet
        ref={sheetRef}
        snapPoints={['22%', '22%']}
        fixed={true}          // 🔥 hamesha open
        showBackdrop={false}  // 🔥 NO black overlay

        onSheetHeightChange={(height) => {
          const delta = BASE_HEIGHT - height; // 🔥 inverse
            console.log(delta ,"delta")
          const dynamicPadding = Math.max(
            MIN_PADDING,
            MIN_PADDING + delta
          );


          setSheetPadding(dynamicPadding);
        }}
      >
        <BookingFooterContent />
      </CommonBottomSheet>

    </>
  );
};

export default BookingDetailsScreen;


