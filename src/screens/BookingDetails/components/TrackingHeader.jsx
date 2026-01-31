// components/BookingHeader.js
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import BookingInfoCard from './TrackingInfoCard';
import { useRoute } from '@react-navigation/native';
import { goBack } from '../../../navigation/navigationService';

const TrackingHeader = () => {
    
    return (

        <View className=' bg-white px-4 py-3 bg-white border-b border-gray-200'>


            <View className="flex-row items-center justify-between  mb-5">
                
                <TouchableOpacity onPress={()=>{goBack()}}>
                    <MaterialIcons name="arrow-back-ios-new" size={22} />
                </TouchableOpacity>

                <Text className="font-heading text-base">
                    Booking Details
                </Text>

                <TouchableOpacity>
                    <Ionicons name="ellipsis-vertical" size={20} />
                </TouchableOpacity>
            </View>

            <BookingInfoCard />
        </View>
    );
};

export default TrackingHeader;
