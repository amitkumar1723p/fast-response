import React, { useState } from "react";
import { View, Text, TouchableOpacity, NativeModules, Linking, Alert } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import TechnicianIssueModal from "./TechnicianIssueModal";
import TechnicianWorkPhotoModal from './TechnicianWorkPhotoModal';
import { useRoute } from "@react-navigation/native";
import { getToken } from "../../../utils/keychainStorage";
import useTechnicianTrackingPermission from "../../../hooks/technician/useTechnicianTrackingPermission";
import { clearRunningJob, setRunningJob } from "../../../redux/slices/runningJobSlice";
import { useDispatch, useSelector } from "react-redux";
import { safeReset } from "../../../navigation/navigationService";

const TechnicianBottomActions = ({ currentStatus, setCurrentStatus, setIssueVisible, issueVisible }) => {

  const route = useRoute();
  const dispatch = useDispatch();

  // 📦 Booking Data from route
  const Technisan_BookingData = route?.params?.Technisan_BookingData ?? {};
  console.log(route)

  const customerLatitude = Technisan_BookingData?.coordinates?.lat ?? null;
  const customerLongitude = Technisan_BookingData?.coordinates?.lng ?? null;


  const [photoModalVisible, setPhotoModalVisible] = useState(false);

  // 📡 Foreground Native Module
  const { ForegroundLocation } = NativeModules;

  // 📦 Running Job from Redux
  const runningJob = useSelector(state => state?.runningJob?.runningJob);
  console.log(runningJob, "runningJob")
  /**
   * 🔥 Decide Primary Button based on status
   */
  const getPrimaryButtonConfig = () => {

    // 🟡 First Time Tracking
    if (currentStatus === "approved") {
      return {
        text: "Start Tracking",
        icon: "navigate",
        bgColor: "bg-indigo-600",
        action: "startTracking"
      };
    }

    // 🟢 Technician travelling
    if (currentStatus === "dispatch") {
      return {
        text: "Upload Work Start Photo",
        icon: "camera",
        bgColor: "bg-blue-600",
        action: "StartingUploadPhoto"
      };
    }

    // 🔵 Work Started
    if (currentStatus === "inprogress") {
      return {
        text: "Upload Completion Photo",
        icon: "checkmark-circle",
        bgColor: "bg-green-600",
        action: "completeWork"
      };
    }

    return null;
  };

  const primaryButton = getPrimaryButtonConfig();


  /**
   * 📍 Open Google Maps Navigation
   */
  const openGoogleMapsNavigation = async (lat, lng) => {

    const googleUrl = `google.navigation:q=${lat},${lng}&mode=d`;
    const browserUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

    const supported = await Linking.canOpenURL(googleUrl);

    if (supported) {
      await Linking.openURL(googleUrl);
    } else {
      await Linking.openURL(browserUrl);
    }
  };


  /**
   * 🚀 Start Tracking
   */
  const startTracking = async () => {

    const token = await getToken();
    if (!token) return;

    const JobData = {
      orderId: Technisan_BookingData?._id,
      customerName: `${Technisan_BookingData?.client?.firstName}-${Technisan_BookingData?.client?.lastName}`,
      serviceName: Technisan_BookingData?.serviceType,
      address: Technisan_BookingData?.location,
      clientLocation: {
        lat: customerLatitude,
        lng: customerLongitude
      }
    };

    // 📡 Start Native Foreground Tracking
    ForegroundLocation.start({
      token: token,
      baseUrl: `https://nurrd-backend.onrender.com/update-location`,
      jobData: JobData
    });

    // 🧠 Save Job in Redux
    dispatch(setRunningJob({
      ...JobData,
      status: "dispatch",
    }));

    // 🔁 Navigate again to refresh tracking screen
    safeReset("technician-tracking", {
      Technisan_BookingData
    });


    // 📍 Open Navigation
    openGoogleMapsNavigation(customerLatitude, customerLongitude);
  };


  /**
   * ⛔ STOP TRACKING FUNCTION
   */
  const stopTracking = () => {
    Alert.alert(
      "Stop Tracking?",
      "Are you sure you want to stop this job tracking?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Stop",
          style: "destructive",
          onPress: () => {
            // 🧹 Clear Redux Running Job
            dispatch(clearRunningJob());
            // ❌ Stop Foreground Service
            // ForegroundLocation.stop();



            // 🔁 Reset UI Status
            // setCurrentStatus("approved");

            // 🏠 Navigate back to home (change if needed)
            // safeReset("home");
          }
        }
      ]
    );
  };


  // 🔐 Ask permission before starting tracking
  const { requestTrackingPermission } = useTechnicianTrackingPermission(startTracking);


  return (
    <>
      <View className="bg-white rounded-t-[30px] px-5 pt-4 pb-8 shadow-xl">

        {/* HANDLE BAR */}
        <View className="items-center mb-4">
          <View className="w-14 h-[5px] bg-gray-200 rounded-full" />
        </View>

        {/* 🔥 PRIMARY BUTTON */}
        {primaryButton && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={async () => {

              const config = primaryButton;

              // 🚀 Start Tracking
              if (config.action === "startTracking") {
                const granted = await requestTrackingPermission();
                if (!granted) return;
                startTracking();
              }

              // 📷 Upload Work Start OR Completion Photo
              if (config.action === "completeWork" || config.action === "StartingUploadPhoto") {
                setPhotoModalVisible(true);
              }

            }}
            className={`${primaryButton.bgColor} py-4 rounded-2xl flex-row justify-center items-center mb-3 shadow-lg`}
          >
            <Ionicons name={primaryButton.icon} size={20} color="#fff" />
            <Text className="text-white ml-2 text-base font-semibold">
              {primaryButton.text}
            </Text>
          </TouchableOpacity>
        )}

        {/* ⛔ STOP TRACKING (ONLY WHEN ACTIVE) */}
        {/* ⚠️ GOT ISSUE BUTTON */}
        { 
          currentStatus == "inprogress" && <TouchableOpacity
            onPress={() => setIssueVisible(true)}
            activeOpacity={0.8}
            className="bg-orange-500 py-4 rounded-2xl flex-row justify-center items-center"
          >
            <Ionicons
              name="alert-circle-outline"
              size={20}
              color="#fff"
            />
            <Text className="text-white ml-2 text-base font-semibold">
              Got Issue?
            </Text>
          </TouchableOpacity>
        }


      </View>
      {console.log(Technisan_BookingData, "Technisan_BookingData?._id")}
      {/* 🔥 ISSUE MODAL */}


      {/* 🔥 PHOTO MODAL */}
      <TechnicianWorkPhotoModal
        visible={photoModalVisible}
        onClose={() => setPhotoModalVisible(false)}
        type={currentStatus}
        workId={runningJob?.workId}
        setCurrentStatus={setCurrentStatus}
      //  setCurrentStatus("inprogress") 
      // onFakeStatusChange={() => {
      //   if (currentStatus === "dispatch") {

      //   } else if (currentStatus === "inprogress") {
      //     setCurrentStatus("complete");
      //   }
      // }}
      />
    </>
  );
};

export default TechnicianBottomActions;