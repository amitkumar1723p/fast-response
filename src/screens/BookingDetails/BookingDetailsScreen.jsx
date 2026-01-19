// src/screens/BookingDetails/BookingDetailsScreen.js
import React from 'react';
import { View, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BookingHeader from './components/BookingHeader';
import BookingInfoCard from './components/BookingInfoCard';
import TechnicianCard from './components/TechnicianCard';
import BookingStatusStepper from './components/BookingStatusStepper';
import BookingMapPlaceholder from './components/BookingMapPlaceholder';
import BookingFooterCTA from './components/BookingFooterCTA';

const BookingDetailsScreen = () => {
  return (
    <>  
   <StatusBar backgroundColor="#2563EB" barStyle="light-content" />
      <SafeAreaView className="flex-1 bg-gray-100">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        >

          <BookingHeader />
    
          <View className="px-4 mt-4 gap-4">
           
            <TechnicianCard />
            <BookingStatusStepper />
            <BookingMapPlaceholder />
          </View>
        </ScrollView>

        <BookingFooterCTA />
      </SafeAreaView>
    </>
  );
};

export default BookingDetailsScreen;
