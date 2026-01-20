import React, { useState } from "react";
import { View,   ScrollView, StatusBar } from "react-native";
import BookingHeader from "./components/BookingHeader";
import BookingTabs from "./components/BookingTabs";
import ServiceCard from "./components/ServiceCard";
import DateSelector from "./components/DateSelector";
import TimeSelector from "./components/TimeSelector";
import ProfessionalInlineCard from "./components/ProfessionalInlineCard";
import AddressBar from "./components/AddressBar.jsx";
import PrimaryButton from "./components/PrimaryButton.jsx";
import CustomBottomSheet from "./components/bottomSheet/CustomBottomSheet.jsx";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BookServiceScreen() {
  const [sheetVisible, setSheetVisible] = useState(false);

  return (

     <> 
     
  <StatusBar backgroundColor="#2563EB" barStyle="light-content" />
      {/* Top safe area */}
      <SafeAreaView edges={['top']} className="bg-[#2563EB]" />
     
     
     <SafeAreaView className="flex-1 bg-white" edges={['left', 'right', 'bottom']}>
      <BookingHeader title="Book Service" step="Step 1 of 2" />
      <BookingTabs active="schedule" />

      <ScrollView className="px-4" showsVerticalScrollIndicator={false}>
        <ServiceCard />
        <DateSelector />
        <TimeSelector />

        <View className="mt-4">
         <ProfessionalInlineCard
  highlight
  buttonText="Done"
  onPress={() => setSheetVisible(true)}
/>
          {/* <ProfessionalInlineCard /> */}
          {/* <ProfessionalInlineCard /> */}
        </View>
      </ScrollView>

      <AddressBar />
      <PrimaryButton title="Continue" />

      {/* Custom Bottom Sheet */}
      <CustomBottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
      />
    </SafeAreaView>
     </>
    
  );
}
