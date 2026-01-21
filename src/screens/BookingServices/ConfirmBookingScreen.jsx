import React from 'react';
import { View, ScrollView, StatusBar, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
export default function ConfirmBookingScreen({ navigation, route }) {

    const ServiceDetails = route?.params?.ServiceDetails || {};
    const technician = route?.params?.technician || {};
    const date = route?.params?.date || null;
    const time = route?.params?.time || null;
    const [description, setDescription] = React.useState('');


//   const [bookNow, { isLoading }] = useBookNowMutation();
const { handleMutation, Loading } = useHandleMutation();
  const [confrimBooking] = useConfrimBookingMutation();

 const handleConfirmBooking = async () => {
    const payload = {
      workId: ServiceDetails?._id,                 // ✅ REQUIRED
      technicianId: technician?._id,               // ✅ REQUIRED

      lat: technician?.coordinates?.lat ?? 28.61,  // TODO: replace with user live location
      lng: technician?.coordinates?.lng ?? 77.20,  // TODO: replace with user live location

      date,                                        // "20-01-2026"
      time,                                        // "08:00 AM"

      serviceType: ServiceDetails?.serviceType,    // e.g. Solar
      serviceCharge: ServiceDetails?.price ?? 0,   // number

      description,                                 // Notes for technician

      // TODO (future):
      // addressId / location string
    }; 
       console.log(payload ,"payload")

    console.log('📦 Confirm Booking Payload:', payload);

    const res = await handleMutation({
      apiFunc: confrimBooking,
      params: payload,
    });

    if (res?.booking?._id) {
      // ✅ SUCCESS FLOW
      navigation.replace('booking-details', {
        bookingId: res.booking._id,
      });
    }
  };

    return (
        <>
            <StatusBar backgroundColor="#2563EB" barStyle="light-content" />
            <SafeAreaView edges={['top']} className="bg-[#2563EB]" />

            <SafeAreaView className="flex-1 bg-white" edges={['left', 'right', 'bottom']} >

                <BookingHeader title="Confirm Booking" step="Step 2 of 2" onPress={() => {
                    navigation.goBack()
                }} />
                <BookingTabs active="confirm" />

                <ScrollView className="px-4 mt-4">
                    {/* Summary Card */}
                    <BookingSummeryCard />

                    {/* Add Extra */}
                    {/* <TouchableOpacity className="border border-gray-200 rounded-xl p-4 mt-4">
            <Text className="font-heading">+ Add Extra services</Text>
          </TouchableOpacity> */}

                    {/* Notes */}
                    {/* <View className="border border-gray-200 rounded-xl p-4 mt-4">
            <Text className="font-heading mb-2">Notes for technician</Text>
            <Text className="text-gray-400">
              Fan making noise near regulator
            </Text>
          </View> */}

                    {/* Total */}
                    {/* <View className="flex-row justify-between items-center mt-4">
            <Text className="font-heading text-lg">Total: ₹317</Text>
            <Text className="text-green-600 text-xs">
              ✔ No hidden charges
            </Text>
          </View> */}

                    <NotesForTechnician
                        value={description}
                        onChangeText={setDescription}
                    />

                    <TotalPaymentCard />
                </ScrollView>

                <AddressBar />
                 <PrimaryButton
        title={Loading ? 'Booking...' : 'Confirm & Book'}
        onPress={handleConfirmBooking}
        disabled={Loading}
      />
            </SafeAreaView>
        </>
    );
}
