import React from 'react';
import { View, ScrollView, StatusBar, Text, TouchableOpacity, Alert, KeyboardAvoidingView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import BookingTabs from './components/BookingTabs';
import ServiceCard from './components/ServiceCard';
import AddressBar from './components/AddressBar';
import PrimaryButton from './components/PrimaryButton';
import BookingHeader from './components/BookingHeader';
import BookingSummeryCard from './components/BookingSummeryCard'
import { goBack } from '../../navigation/navigationService';
import NotesForTechnician from './components/NotesForTechnician'
import TotalPaymentCard from './components/TotalPaymentCard'
import { useConfrimBookingMutation, useGetMatchTechniciansMutation } from '../../redux/api/Booking';
import useHandleMutation from '../../hooks/useHandleMutation';
import { CommonActions } from "@react-navigation/native";
import { ColorSpace } from 'react-native-reanimated';
import { useKeyboardVisible } from '../../hooks/useKeyboard';
export default function ConfirmBookingScreen({ navigation, route }) {

  const isKeyboardVisible = useKeyboardVisible()
  const insets = useSafeAreaInsets();
  const ServiceDetails = route?.params?.ServiceDetails || {};
  const technician = route?.params?.technician || {};
  const date = route?.params?.date || null;
  const time = route?.params?.time || null;
  const workId = route?.params?.workId || null;
  const serviceType = route?.params?.serviceType || null;
  const serviceCharge = route?.params?.serviceCharge || null;

  console.log(route?.params, 'route?.params')

  const [description, setDescription] = React.useState('');
  //   const [bookNow, { isLoading }] = useBookNowMutation();
  const { handleMutation, Loading } = useHandleMutation();
  const [confrimBooking] = useConfrimBookingMutation();

  String()


  const handleConfirmBooking = async () => {


    const payload = {
      workId: workId,                 // ✅ REQUIRED
      technicianId: technician?._id,               // ✅ REQUIRED

      lat: technician?.coordinates?.lat ?? 28.61,  // TODO: replace with user live location
      lng: technician?.coordinates?.lng ?? 77.20,  // TODO: replace with user live location

      date,                                        // "20-01-2026"
      time,                                        // "08:00 AM"

      serviceType: serviceType,    // e.g. Solar
      // serviceCharge:  String(serviceCharge) ,   // number

      //  serviceCharge: `${serviceCharge}`,   // number
      serviceCharge: serviceCharge != null
        ? String(serviceCharge)
        : "0",

      description,                                 // Notes for technician

      // TODO (future):
      // addressId / location string
    };

    console.log(payload, "handleConfirmBooking")


    const res = await handleMutation({
      apiFunc: confrimBooking,
      params: payload,
    });



    if (res?.booking?._id) {
      if (res?.booking?._id) {
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              { name: "MainTabs" },            // ✅ root screen
              { name: "booking" },             // ✅ MyBookingsScreen
            ],
          })
        );
      }

    }

  };

  return (
    <>
      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />
      <SafeAreaView edges={['top']} className="bg-[#2563EB]" />

      <SafeAreaView className="flex-1 bg-white" edges={['left', 'right', 'bottom']} >

        <KeyboardAvoidingView
          // keyboardVerticalOffset={40}
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : isKeyboardVisible ? "height" : ""}

        >



          <BookingHeader title="Confirm Booking" step="Step 2 of 2" onPress={() => {
            navigation.goBack()
          }} />


          <BookingTabs active="confirm" />
 {/* { console.log(ServiceDetails ,"ServiceDetails")} */}
          <ScrollView className="px-4 m-2">
            {/* Summary Card */}
            <BookingSummeryCard 
            serviceType={serviceType}
            
            ServiceDetails={ServiceDetails}
              technician={technician}
              date={date}
              time={time} />



            <NotesForTechnician
              value={description}
              onChangeText={setDescription}
            />

            <TotalPaymentCard />
          </ScrollView>

          <AddressBar />
          <View style={{ paddingBottom: isKeyboardVisible ? insets?.bottom : 2 }}>
            <PrimaryButton
              title={Loading ? 'Booking...' : 'Confirm & Book'}
              onPress={handleConfirmBooking}
              disabled={Loading}
            />
          </View>


        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}
