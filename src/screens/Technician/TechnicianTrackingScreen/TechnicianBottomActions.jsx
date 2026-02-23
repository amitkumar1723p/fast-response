import React, { useState } from "react";
import { View, Text, TouchableOpacity, NativeModules } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import TechnicianIssueModal from "./TechnicianIssueModal";
import TechnicianWorkPhotoModal from './TechnicianWorkPhotoModal'
import { Linking, Alert } from "react-native";
import { useRoute } from "@react-navigation/native";
import { getToken } from "../../../utils/keychainStorage";
import useTechnicianTrackingPermission from "../../../hooks/technician/useTechnicianTrackingPermission";
import { startTrackingNotification } from "../../../services/trackingNotification";
import { setRunningJob } from "../../../redux/slices/runningJobSlice";
import { useDispatch } from "react-redux";
const TechnicianBottomActions = ({ currentStatus, setCurrentStatus }) => {

  const route = useRoute()
 const  dispatch =useDispatch()
  const Technisan_BookingData = route?.params?.Technisan_BookingData
    ?? {};
  console.log(Technisan_BookingData, "route")
  const customerLatitude = Technisan_BookingData?.coordinates?.lat ?? null;
  const customerLongitude = Technisan_BookingData?.coordinates?.lng ?? null;

  const [issueVisible, setIssueVisible] = useState(false);
  const [photoModalVisible, setPhotoModalVisible] = useState(false);
  const { ForegroundLocation } = NativeModules;
  console.log(photoModalVisible, "photoModalVisible",)
  /**
   * 🔥 Decide Button Text + Icon Based On Status
   */
  const getPrimaryButtonConfig = () => {

    if (currentStatus === "approved") {
      return {
        text: "Start Tracking",
        icon: "navigate",
        bgColor: "bg-indigo-600",
      };
    }

    if (currentStatus === "dispatch") {
      return {
        text: "Upload Work Start Photo",
        icon: "camera",
        bgColor: "bg-blue-600",
      };
    }

    if (currentStatus === "inprogress") {
      return {
        text: "Upload Work Completion Photo",
        icon: "checkmark-circle",
        bgColor: "bg-green-600",
      };
    }

    return null;
  };

  const primaryButton = getPrimaryButtonConfig();


  //  Open Goole map seciton 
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
      }
    ForegroundLocation.start({
      token: token,
      baseUrl: `https://nurrd-backend.onrender.com/update-location`,


      // orderId: customerLatitude?.token,
      // customerName: `${customerLatitude?.firstName}-${customerLatitude?.lastName}`,
      // serviceName: customerLatitude?.serviceType,
      // address: customerLatitude?.location,

      // clientLocation: {
      //   lat: customerLatitude,
      //   lng: customerLongitude
      // }

   
      jobData: JobData
    });


  console.log(Technisan_BookingData ,"Technisan_BookingDatab")
    

 dispatch(
  setRunningJob({
   ...JobData ,
    status: "inprogress",
 
  })
);

    openGoogleMapsNavigation(customerLatitude, customerLongitude);
  };
  const { requestTrackingPermission } = useTechnicianTrackingPermission(startTracking);

  return (
    <>
      <View className="bg-white rounded-t-[30px] px-5 pt-4 pb-8 shadow-xl">

        {/* Handle Bar */}
        <View className="items-center mb-4">
          <View className="w-14 h-[5px] bg-gray-200 rounded-full" />
        </View>

        {/* 🔥 PRIMARY STATUS BUTTON (Dynamic) */}
        {primaryButton && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={async () => {

              if (currentStatus === "approved") {
                const granted = await requestTrackingPermission();
                if (!granted) return;
                startTracking()
                // const token = await getToken();

                // if (token) {  
                //   ForegroundLocation.start({
                //     token: token,
                //     // baseUrl: `https://react-native-pz5p.onrender.com/api/work/update-location`,
                //       baseUrl: `https://nurrd-backend.onrender.com/update-location`,
                //   });

                //   console.log("🚀 Technician Tracking Started");
                // }


                // openGoogleMapsNavigation(customerLatitude, customerLongitude);

              } else {
                // Open photo modal for dispatch / inprogress
                setPhotoModalVisible(true);
              }

            }}
            className={`${primaryButton.bgColor} py-4 rounded-2xl flex-row justify-center items-center mb-3 shadow-lg`}
          >
            <Ionicons
              name={primaryButton.icon}
              size={20}
              color="#fff"
            />
            <Text className="text-white ml-2 text-base font-semibold">
              {primaryButton.text}
            </Text>
          </TouchableOpacity>
        )}


        {/* 🔥 GOT ISSUE BUTTON (Always Visible) */}
        <TouchableOpacity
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

      </View>

      {/* 🔥 ISSUE MODAL */}
      <TechnicianIssueModal
        visible={issueVisible}
        onClose={() => setIssueVisible(false)}
      />

      {/* 🔥 PHOTO MODAL UI */}
      <TechnicianWorkPhotoModal
        visible={photoModalVisible}
        onClose={() => setPhotoModalVisible(false)}
        type={currentStatus}
        // testing purpose:
        onFakeStatusChange={() => {
          if (currentStatus === "dispatch") {
            setCurrentStatus("inprogress");
          } else if (currentStatus === "inprogress") {
            setCurrentStatus("complete");
          }
        }}
      />
    </>
  );
};

export default TechnicianBottomActions;
