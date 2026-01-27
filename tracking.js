import React from "react";
import { View, TouchableOpacity, Text, StatusBar } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useRoute } from "@react-navigation/native";

import NativeTrackingMap from "../components/NativeTrackingMap";
import { useGetTrackingQuery } from "../../../redux/api/Booking";

import io from "socket.io-client";

const BASE_URL = "https://5ab6486fe834.ngrok-free.app";

export default function TrackingMapFullScreen({ navigation }) {
  const route = useRoute();
  const { workId , technicianId } = route.params;
  const insets = useSafeAreaInsets();

  // ✅ Live technician location
  const [liveTechnician, setLiveTechnician] = React.useState(null);

  // ✅ RTK query for initial data (polyline + ETA + distance)
  const { data, isLoading } = useGetTrackingQuery(workId, {
    skip: !workId,
    pollingInterval: 15000, // ✅ fallback refresh (optional)
  });
  console.log("data " ,data)
  const technician = data?.technician?.coordinates || null;
  const client = data?.client?.coordinates || null;
  const polyline = data?.polyline || "";
  // ✅ 1) Initial technician set (first time map load)
  React.useEffect(() => {
    if (technician) {
      setLiveTechnician(technician);
    }
  }, [technician]);



// ✅ 2) Socket connect for realtime updates. -- working code  
React.useEffect(() => {
  if (!technicianId) return; // ✅ jab tak technicianId na ho tab tak socket mat lagao

  const socket = io(BASE_URL, {
    transports: ["websocket"],
     reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
  });

  socket.on("connect", () => {
    console.log("✅ socket connected:", socket.id);
  });
           
  // ✅ Backend is event pe emit kar raha hai: track-${technicianId}
  const eventName = `track-${technicianId}`;  
   console.log(`track-${technicianId}`)

  socket.on(eventName, (payload) => {
     console.log(payload ,"payload")
     console.log('start fetch  technician lat and long .......')
    // payload: { lat, lng, time, workId }
    if (payload?.lat && payload?.lng) {
      setLiveTechnician({ lat: payload.lat, lng: payload.lng });
    }
  });

  socket.on("disconnect", () => {
    console.log("❌ socket disconnected");
  });

socket.on("connect_error", (err) => {
  console.log("❌ connect_error:", err);
});

  

  return () => {
    socket.off(eventName); // ✅ clean listener
    socket.disconnect();
  };
}, [technicianId]);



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
              onPress={() => navigation.goBack()}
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
          {!isLoading && (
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
              ETA: {data?.eta || "--"}
            </Text>
            <Text className="text-gray-500">
              Distance: {data?.distance || "--"}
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