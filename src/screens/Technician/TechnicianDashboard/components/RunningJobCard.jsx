import React from "react";
import { View, Text, TouchableOpacity, Linking } from "react-native";
import { useSelector } from "react-redux";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const RunningJobCard = () => {

  const navigation = useNavigation();
  const runningJob = useSelector(
    state => state.runningJob.runningJob
  );
   console.log(runningJob ,"running Job")

  if (!runningJob) return null;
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
  return (
    <View className="mx-4 mt-4 bg-white rounded-3xl p-4 shadow-lg">

      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-lg font-bold text-gray-800">
          🚧 Running Job
        </Text>
        <Ionicons name="timer" size={22} color="#2563EB" />
      </View>

      <Text className="text-sm text-gray-600">
        Customer: {runningJob.customerName}
      </Text>

      <Text className="text-sm text-gray-600">
        Service: {runningJob.serviceName}
      </Text>

      <Text className="text-sm text-gray-600 mb-3">
        Status: {runningJob.status}
      </Text>

      <TouchableOpacity
        onPress={()=>{
      console.log( runningJob ,"runningJob")
              
         let Lat = runningJob?.coordinates?.lat  
         let Lang = runningJob?.coordinates?.lng

          console.log(Lat ,Lang ,"Lang")
            openGoogleMapsNavigation(Lat ,Lang)
        }}
        className="bg-blue-600 py-3 rounded-xl flex-row justify-center items-center"
      >
        <Ionicons name="navigate" size={18} color="#fff" />
        <Text className="text-white ml-2 font-semibold">
          Resume Tracking
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RunningJobCard;