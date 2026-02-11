
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { navigate } from '../../../navigation/navigationService';
import { getSocket } from '../../../utils/socket';
import CancelBookingModal from "../../../components/modal/CancelBookingModal";

const TrackingFooterContent = ({ workId, technicianId, data }) => {

  const [DistanceTime, setDistanceTime] = useState({})
const [showCancelModal, setShowCancelModal] = useState(false);
  useEffect(() => {
    setDistanceTime({ etaMinutes: data?.eta, distance: data?.distance })
  }, [data])


  useEffect(() => {

    const socket = getSocket();


    socket.on(`technician_eta_update-${technicianId}`, (payload) => {


      setDistanceTime({
        etaMinutes: payload?.eta,
        distance: payload?.distance,
      });
    });

    return () => {

      socket.off(`technician_eta_update-${technicianId}`);
    };
  }, []);


  const insets = useSafeAreaInsets(); // 👈 bottom safe area
  return (
     <> 
    <View className="px-5"

      style={{
        paddingBottom: 12, // 🔥 SAFE AREA FIX
      }}
    >
       
      {/* ETA + Distance */}

      <View className="flex-row items-center justify-between mb-4">
        <View>
          <Text className="text-[11px] text-gray-400 uppercase tracking-wider">
            Estimated Arrival
          </Text>
          <Text className="font-heading text-2xl mt-1">
            {DistanceTime?.etaMinutes || "--"}
          </Text>
        </View>




        {/* Divider */}
        <View className="h-10 w-[1px] bg-gray-200" />

        <View>
          <Text className="text-[11px] text-gray-400 uppercase tracking-wider">
            Distance
          </Text>
          <Text className="font-heading text-2xl mt-1 text-right">
            {DistanceTime?.distance || "--"}
          </Text>
        </View>
      </View>

      {/* CTA */}
      <TouchableOpacity

        onPress={() => navigate("tracking-map-full", { workId, technicianId })}
        activeOpacity={0.85}
        className="bg-blue-600 py-4 rounded-2xl flex-row items-center justify-center gap-2"
      >
        <Text className="text-white font-heading text-base">
          View Full Journey Details
        </Text>
        <Ionicons name="chevron-forward" size={18} color="#fff" />
      </TouchableOpacity>
 <TouchableOpacity
  onPress={() => setShowCancelModal(true)}
  activeOpacity={0.85}
  className="bg-red-500 py-4 rounded-2xl flex-row items-center justify-center gap-2 mt-3"
>
  <Text className="text-white font-heading text-base">
    Cancel Booking
  </Text>
  <Ionicons name="close-circle-outline" size={18} color="#fff" />
</TouchableOpacity>
    </View>

    <CancelBookingModal
  visible={showCancelModal}
  onClose={() => setShowCancelModal(false)}
  onConfirm={() => {
    setShowCancelModal(false);
    navigate("cancel-booking", { workId });
  }}
/>

    </>
  );
};

export default TrackingFooterContent;


