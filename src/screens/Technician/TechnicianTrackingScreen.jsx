// src/screens/TechnicianTracking/TechnicianTrackingScreen.js

import React, { useEffect, useState } from "react";
import { View, StatusBar, useWindowDimensions, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";

import TechnicianTrackingHeader from "./TechnicianTrackingScreen/TechnicianTrackingHeader";
import TechnicianTrackingStatusStepper from "./TechnicianTrackingScreen/TrackingStatusStepper"

import TechnicianLiveMap from "./TechnicianTrackingScreen/TechnicianLiveMap";

import { useGetTrackingQuery } from "../../redux/api/Booking";
import { getSocket } from "../../utils/socket";
import TechnicianBottomActions from "./TechnicianTrackingScreen/TechnicianBottomActions";
import { useSelector } from "react-redux";
import DispatchTravelCard from "./TechnicianTrackingScreen/DispatchTravelCard";
import TechnicianIssueModal from "./TechnicianTrackingScreen/TechnicianIssueModal";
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





  // Upload Photo 
  const [currentStatus, setCurrentStatus] = useState("approved");
  const [photoModalVisible, setPhotoModalVisible] = useState(false);



  const runningJob = useSelector(
    state => state.runningJob.runningJob
  );

  // 👇 AUTO STATUS SYNC --start
  useEffect(() => {
    if (runningJob?.status) {
      setCurrentStatus(runningJob.status);
    }
  }, [runningJob]);

  const [issueVisible, setIssueVisible] = useState(false)
  const [TechnisanReached, setTechnisianReached] = useState(false)
  const renderTrackingView = () => {

    switch (currentStatus) {

      case "approved":
        return (
          <View className="flex-1 items-center justify-center">
            <Text className="text-gray-400">
              Waiting for Dispatch...
            </Text>
          </View>
        );

      case "dispatch":
        return (
          <DispatchTravelCard setIssueVisible={setIssueVisible} setTechnisianReached={setTechnisianReached} />
        )

      case "inprogress":
        return (
          <View className="flex-1 items-center justify-center">
            <Text className="text-blue-500">
              Work In Progress...
            </Text>
          </View>
        );

      case "complete":
        return (
          <View className="flex-1 items-center justify-center">
            <Text className="text-green-500">
              Job Completed 🎉
            </Text>
          </View>
        );

      default:
        return null;
    }

  };

  // 👇 AUTO STATUS SYNC --end
  return (
    <>
      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

      <SafeAreaView className="flex-1 bg-gray-100">

        {/* <TechnicianTrackingHeader
          service={bookingData?.service}
          date={bookingData?.date}
          time={bookingData?.time}
        /> */}

        <TechnicianTrackingStatusStepper currentStatus={currentStatus} setCurrentStatus={setCurrentStatus} />

        <View className="flex-1">
          {renderTrackingView()}
        </View>

        {
          (TechnisanReached ||currentStatus!="dispatch") &&
          <View className="w-full">
            <TechnicianBottomActions issueVisible={issueVisible} setIssueVisible={setIssueVisible} currentStatus={currentStatus} setCurrentStatus={setCurrentStatus} />

          </View>
        }


        <TechnicianIssueModal
          workId={runningJob?.orderId}
          visible={issueVisible}
          onClose={() => setIssueVisible(false)}
          currentStatus={currentStatus}
        />
      </SafeAreaView>
    </>
  );
};

export default TechnicianTrackingScreen;
