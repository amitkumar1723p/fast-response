// src/screens/TechnicianTracking/TechnicianTrackingScreen.js

import React, { useEffect, useState } from "react";
import { View, StatusBar, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";

import TechnicianTrackingHeader from "./TechnicianTrackingScreen/TechnicianTrackingHeader";
import TechnicianTrackingStatusStepper from "./TechnicianTrackingScreen/TrackingStatusStepper"

import TechnicianLiveMap from "./TechnicianTrackingScreen/TechnicianLiveMap";

import { useGetTrackingQuery } from "../../redux/api/Booking";
import { getSocket } from "../../utils/socket";
import TechnicianBottomActions from "./TechnicianTrackingScreen/TechnicianBottomActions";

const TechnicianTrackingScreen = () => {

  const route = useRoute();
  const { workId, technicianId, bookingData } = route.params || {};

  const { height, width } = useWindowDimensions();
  const mapHeight = height * 0.60;

  // 🔥 API Tracking Data
  const { data } = useGetTrackingQuery(workId, {
    skip: !workId
  });

  const technician = data?.technician?.coordinates || null;
  const client = data?.client?.coordinates || null;
  const polyline = data?.polyline || "";

  const [liveTechnician, setLiveTechnician] = useState(null);

  // 🔥 SOCKET LIVE TRACKING
  useEffect(() => {

    const socket = getSocket();
    const eventName = `track-${technicianId}`;

    socket.on(eventName, payload => {
      if (payload?.lat && payload?.lng) {
        setLiveTechnician({
          lat: payload.lat,
          lng: payload.lng,
        });
      }
    });

    return () => socket.off(eventName);

  }, [technicianId]);

  useEffect(() => {
    if (technician) {
      setLiveTechnician(technician);
    }
  }, [technician]);

  // Upload Photo 
  const [currentStatus, setCurrentStatus] = useState("inprogress");
  const [photoModalVisible, setPhotoModalVisible] = useState(false);

 

  return (
    <>
      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

      <SafeAreaView className="flex-1 bg-gray-100">

        <TechnicianTrackingHeader
          service={bookingData?.service}
          date={bookingData?.date}
          time={bookingData?.time}
        />

        <TechnicianTrackingStatusStepper currentStatus={currentStatus} setCurrentStatus={setCurrentStatus} />

        <View className="flex-1">
          <TechnicianLiveMap
            technician={liveTechnician}
            client={client}
            polyline={polyline}
            mapHeight={mapHeight}
          />
        </View>


        {/* MOBILE BOTTOM ACTIONS */}
        <View className="w-full">
          <TechnicianBottomActions currentStatus={currentStatus} setCurrentStatus={setCurrentStatus}/>
        </View>
      </SafeAreaView>
    </>
  );
};

export default TechnicianTrackingScreen;
