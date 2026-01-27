import React, { useRef, useState } from "react";
import { View, ScrollView, StatusBar, Alert } from "react-native";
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
import ShowTechnision from './components/ShowTechnision.jsx'
import { goBack, navigate } from "../../navigation/navigationService.js";
import useHandleMutation from "../../hooks/useHandleMutation.js";
import { useGetMatchTechniciansMutation } from "../../redux/api/Booking.js";
import ProfessionalSheetCard from "./components/bottomSheet/ProfessionalSheetCard.jsx";
import { useSelector } from "react-redux";
export default function BookServiceScreen({ navigation, route }) {
  const [sheetVisible, setSheetVisible] = useState(false);
  const { handleMutation, Loading } = useHandleMutation();
  const [getMatchTechnicians] = useGetMatchTechniciansMutation();
  const [BookingData, setBookingData] = useState(false)
  const { ServiceDetails = {} } = route.params || {};

  const sheetRef = useRef(null);

  // api call state 
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [technicians, setTechnicians] = useState([]);
  const [loadingTechs, setLoadingTechs] = useState(false);
  const [workId, setWorkId] = useState("")

const userLocation = useSelector(state => state?.location?.userLocation);
const latitude = userLocation?.latitude || null;
const longitude = userLocation?.longitude || null;
  const openProfessionalsSheet = async () => {


    setSheetVisible(true);
    setLoadingTechs(true);
    
    const payload = {
      serviceType: ServiceDetails.serviceType,
      specialization: ServiceDetails.specialization,
      description: ServiceDetails.title,
      serviceCharge: ServiceDetails.price,
      // lat: 28.6315,   // Connaught Place, New Delhi
     // lng: 77.2167,   // Connaught Place, New Delhi

         lat: latitude    ,   // Connaught Place, New Delhi
         lng: longitude  , 
      // Connaught Place, New Delhi

      date: selectedDate,
    };


    // 👇 agar data already hai to dobara API mat call karo
    if (technicians.length <= 0) {
      const res = await handleMutation({
        apiFunc: getMatchTechnicians, // actually createWork API
        params: payload,
      });

      

      if (res?.matchingTechnicians) {
            Alert.alert(res?.work?._id || "") 
        setWorkId(res?.work?._id || "")
        setTechnicians(res.matchingTechnicians);
      }
    }


    setLoadingTechs(false);
  };
  return (

    <>

      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />
      {/* Top safe area */}
      <SafeAreaView edges={['top']} className="bg-[#2563EB]" />


      <SafeAreaView className="flex-1 bg-white" edges={['left', 'right', 'bottom']}>
        <BookingHeader title="Book Service" step="Step 1 of 2" onPress={() => {
          navigation.goBack()
        }} />
        <BookingTabs active="schedule" />

        <ScrollView className="px-4" showsVerticalScrollIndicator={false}>
          <ServiceCard ServiceDetails={ServiceDetails} />
          <DateSelector onChange={setSelectedDate} />
          <TimeSelector onChange={setSelectedTime} />

          <View className="mt-4">

            <ShowTechnision onPress={openProfessionalsSheet} loadingTechs={loadingTechs} />
            {/* <ProfessionalInlineCard /> */}

          </View>
        </ScrollView>

        <AddressBar />
        <PrimaryButton title="Continue" onPress={() => {
          // navigate('confirm-booking');
        }} />

        {/* Custom Bottom Sheet */}
        <CustomBottomSheet
          sheetheading={''}
          ref={sheetRef}
          visible={sheetVisible}
          onClose={() => setSheetVisible(false)}
        >


          <ProfessionalSheetCard
            loadingTechs={loadingTechs}
            technicians={technicians}

            onConfirm={(tech) => {
              sheetRef.current?.close(); // 👈 PROPER MANAGEMENT

              navigate("confirm-booking", {
                ServiceDetails,
                technician: tech,
                date: selectedDate,
                time: selectedTime,
                workId: workId
              });
            }}
          />

        </CustomBottomSheet>
      </SafeAreaView>
    </>

  );
}
