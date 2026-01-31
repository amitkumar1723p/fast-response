 



import React, { useEffect, useState } from "react";
import { View, TouchableOpacity, Text, StatusBar, Platform } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useRoute } from "@react-navigation/native";

import NativeTrackingMap from "../components/NativeTrackingMap";
import { useGetTrackingQuery } from "../../../redux/api/Booking";
import MapSkeleton from './MapSkeleton'

 import { getSocket } from "../../../utils/socket";
import { goBack } from "../../../navigation/navigationService";

const BASE_URL = "https://85c8e0454dee.ngrok-free.app";

export default function TrackingMapFullScreen({ navigation  , MainScreenWorkId ,
MainScreenTechnicianId ,}) {
  const route = useRoute();
  


const workId = route?.params?.workId || MainScreenWorkId;
const technicianId = route?.params?.technicianId  || MainScreenTechnicianId;
  const insets = useSafeAreaInsets();

  // ✅ Live technician location
  const [liveTechnician, setLiveTechnician] = React.useState(null);

  // ✅ RTK query for initial data (polyline + ETA + distance)
  const { data, isLoading ,isFetching  } = useGetTrackingQuery(workId, {
    skip: !workId,
    // pollingInterval: 15000, // ✅ fallback refresh (optional)
      refetchOnMountOrArgChange: true,
  });
 
  const technician = data?.technician?.coordinates || null;
  const client = data?.client?.coordinates || null;
  const polyline = data?.polyline || "";

  


const [DistanceTime ,setDistanceTime] = useState({})


  // ✅ 1) Initial technician set (first time map load)
  React.useEffect(() => {
    if (technician) {
      setLiveTechnician(technician);
    }
  }, [technician]);

 

// ✅ 2) Socket connect for realtime updates. -- working code  
 useEffect(() => {
  if (!technicianId) return;

  const socket = getSocket();
  const eventName = `track-${technicianId}`;
  console.log(eventName ,"eventName")
  socket.on(eventName, (payload) => {
     console.log(payload ,"payload lat")
    if (payload?.lat && payload?.lng) {
      setLiveTechnician({
        lat: payload.lat,
        lng: payload.lng,

      });



    }
  });
  console.log(`technician_eta_update-${technicianId}` ,"`technician_eta_update-${technicianId}`")
  socket.on(`technician_eta_update-${technicianId}`, (payload) => {
    console.log(payload ,"payload latidsjdfsijdfsi")
     
    setDistanceTime({
      etaMinutes: payload?.eta,
      distance: payload?.distance,
    });
  });

  return () => {
    socket.off(eventName);
    socket.off(`technician_eta_update-${technicianId}`);
  };
}, [technicianId]);


 useEffect(()=>{
setDistanceTime({etaMinutes :data?.eta  ,distance :data?.distance})
 } ,[data])

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#2563EB" />

      <SafeAreaView className="flex-1 bg-black">
        {/* ✅ Top Header */}
        <View
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            zIndex: 50,
            paddingTop: insets.top + 8,
            paddingHorizontal: 16,
          }}
        >
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => goBack()}
              className="bg-white/90 rounded-full px-3 py-2 flex-row items-center gap-2"
            >
              <Ionicons name="chevron-back" size={18} color="#111827" />
              <Text className="text-gray-900 font-semibold">Back</Text>
            </TouchableOpacity>

            <View className="bg-white/90 rounded-full px-4 py-2">
              <Text className="text-gray-900 font-semibold">Live Tracking</Text>
            </View>
          </View>
        </View>

        {/* ✅ Full Screen Map */}
        <View className="flex-1">
          {isLoading  || isFetching?
            <MapSkeleton />:(
            <NativeTrackingMap
              technician={liveTechnician} // ✅ realtime marker movement
              client={client}
              polyline={polyline}
              height={"100%"}
              followTechnician={true}
            />
          )}
        </View>

        {/* ✅ Bottom Info */}
        <View
          style={{
            position: "absolute",
            
            left: 0,
            right: 0,
            bottom: 0,
            paddingHorizontal: 16,
            paddingBottom: insets.bottom + 12, 
          }}
        >
          <View className="bg-white rounded-2xl p-4">
            <Text className="text-gray-900 font-semibold text-base">
              ETA: {DistanceTime?.etaMinutes || "--"}
            </Text>
            <Text className="text-gray-500">
              Distance: {DistanceTime?.distance  || "--"}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}


// io.emit(`track-${technicianId}`, {
//   lat,
//   lng,
//   polyline,     // ✅ add this
//   eta,          // ✅ optional
//   distance      // ✅ optional
// });
 

// socket.on(eventName, (payload) => {
//   if (payload?.lat != null && payload?.lng != null) {
//     setLiveTechnician({ lat: payload.lat, lng: payload.lng });
//   }

//   if (payload?.polyline) {
//     setLivePolyline(payload.polyline); // ✅ new polyline state
//   }
// });