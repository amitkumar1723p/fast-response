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
export default function ConfirmBookingScreen({ navigation }) {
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

                    <NotesForTechnician />
                    <TotalPaymentCard />
                </ScrollView>

                <AddressBar />
                <PrimaryButton title="Confirm & Book" />
            </SafeAreaView>
        </>
    );
}
