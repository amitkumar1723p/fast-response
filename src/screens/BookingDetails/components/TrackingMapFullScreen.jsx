// import React from "react";
// import { View, TouchableOpacity, Text, StatusBar } from "react-native";
// import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { useRoute } from "@react-navigation/native";

// import NativeTrackingMap from "../components/NativeTrackingMap";
// import { useGetTrackingQuery } from "../../../redux/api/Booking";

// // ❌ socket not needed for fake tracking
// // import io from "socket.io-client";
// // const BASE_URL = "https://5ab6486fe834.ngrok-free.app";

// export default function TrackingMapFullScreen({ navigation }) {
//   const route = useRoute();
//   const { workId, technicianId } = route.params;
//   const insets = useSafeAreaInsets();

//   // ✅ Live technician location (marker)
//   const [liveTechnician, setLiveTechnician] = React.useState(null);



  
//   // ✅ RTK query for initial data (polyline + ETA + distance)
//   const { data, isLoading } = useGetTrackingQuery(workId, {
//     skip: !workId,
//     pollingInterval: 15000,
//   });

//   const technician = data?.technician?.coordinates || null;
//   const client = data?.client?.coordinates || null;
//   const polyline = data?.polyline || "";

//   // ✅ set initial technician location (first time)
//   React.useEffect(() => {
//     if (technician?.lat && technician?.lng) {
//       setLiveTechnician({
//         lat: Number(technician.lat),
//         lng: Number(technician.lng),
//       });
//     }
//   }, [technician?.lat, technician?.lng]);

//   // ============================================================
//   // ✅ FAKE TRACKING MODE (FULL WORKING)
//   // Goal: Socket ke bina marker ko move hota hua dikhana
//   // ============================================================

//   // 🔥 Fake tracking ON/OFF switch
//   const FAKE_TRACKING_ENABLED = true;

//   // ✅ refs (for smooth updates without extra re-renders)
//   const currentRef = React.useRef(null); // current visible marker position
//   const targetRef = React.useRef(null); // next target position

//   // ✅ Start Fake Tracking when initial technician is available
//   React.useEffect(() => {
//     if (!FAKE_TRACKING_ENABLED) return;

//     // ✅ initial point should exist
//     if (!technician?.lat || !technician?.lng) return;

//     // ✅ seed current position
//     currentRef.current = {
//       lat: Number(technician.lat),
//       lng: Number(technician.lng),
//     };

//     setLiveTechnician(currentRef.current);

//     // ------------------------------------------------------------
//     // ✅ Fake destination point (just for demo)
//     // Here we generate a target point near technician to simulate movement
//     //
//     // 🔥 You can change these values to see different movement
//     // ------------------------------------------------------------
//     targetRef.current = {
//       lat: Number(technician.lat) + 0.0025, // ~ small move north
//       lng: Number(technician.lng) + 0.0020, // ~ small move east
//     };

//     // ✅ STEP 1: Slowly move marker toward target (smooth animation loop)
//     const smoothInterval = setInterval(() => {
//       if (!currentRef.current || !targetRef.current) return;

//       // ✅ interpolation factor
//       // 0.05 = slow smooth movement
//       // 0.15 = faster movement
//       const speed = 0.08;

//       const nextLat =
//         currentRef.current.lat +
//         (targetRef.current.lat - currentRef.current.lat) * speed;

//       const nextLng =
//         currentRef.current.lng +
//         (targetRef.current.lng - currentRef.current.lng) * speed;

//       const next = { lat: nextLat, lng: nextLng };

//       currentRef.current = next;
//       setLiveTechnician(next); // ✅ update marker position
//     }, 120); // ✅ 120ms = smooth enough without heavy load

//     // ✅ STEP 2: Every few seconds generate a NEW fake target
//     // so it keeps moving like real tracking
//     const changeTargetInterval = setInterval(() => {
//       if (!currentRef.current) return;

//       // ------------------------------------------------------------
//       // ✅ FAKE technician lat/lng generate
//       // This is only for demo purpose (fake movement simulation)
//       //
//       // Logic:
//       // - current location se thoda random offset add karo
//       // - marker will keep moving in random direction
//       // ------------------------------------------------------------
//       const randomLatOffset = (Math.random() - 0.5) * 0.0015; // -0.00075 to +0.00075
//       const randomLngOffset = (Math.random() - 0.5) * 0.0015;

//       targetRef.current = {
//         lat: currentRef.current.lat + randomLatOffset,
//         lng: currentRef.current.lng + randomLngOffset,
//       };

//       // ✅ Debug log (optional)
//       // console.log("🎯 New fake target:", targetRef.current);
//     }, 3000); // ✅ 3 sec me new direction milegi

//     return () => {
//       clearInterval(smoothInterval);
//       clearInterval(changeTargetInterval);
//     };
//   }, [FAKE_TRACKING_ENABLED, technician?.lat, technician?.lng]);

//   // ============================================================
//   // ✅ REAL SOCKET TRACKING (KEEP DISABLED while FAKE mode ON)
//   // ============================================================
//   // React.useEffect(() => {
//   //   if (FAKE_TRACKING_ENABLED) return; // ✅ fake ON → real socket OFF
//   //   if (!technicianId) return;
//   //
//   //   const socket = io(BASE_URL, {
//   //     transports: ["websocket"],
//   //     reconnection: true,
//   //     reconnectionAttempts: 10,
//   //     reconnectionDelay: 1000,
//   //   });
//   //
//   //   socket.on("connect", () => console.log("✅ socket connected:", socket.id));
//   //
//   //   const eventName = `track-${technicianId}`;
//   //   socket.on(eventName, (payload) => {
//   //     if (payload?.lat != null && payload?.lng != null) {
//   //       setLiveTechnician({ lat: Number(payload.lat), lng: Number(payload.lng) });
//   //     }
//   //   });
//   //
//   //   return () => {
//   //     socket.off(eventName);
//   //     socket.disconnect();
//   //   };
//   // }, [technicianId]);

//   return (
//     <>
//       <StatusBar barStyle="light-content" backgroundColor="#2563EB" />

//       <SafeAreaView className="flex-1 bg-black">
//         {/* ✅ Top Header */}
//         <View
//           style={{
//             position: "absolute",
//             left: 0,
//             right: 0,
//             zIndex: 50,
//             paddingTop: insets.top + 8,
//             paddingHorizontal: 16,
//           }}
//         >
//           <View className="flex-row items-center justify-between">
//             <TouchableOpacity
//               onPress={() => navigation.goBack()}
//               className="bg-white/90 rounded-full px-3 py-2 flex-row items-center gap-2"
//             >
//               <Ionicons name="chevron-back" size={18} color="#111827" />
//               <Text className="text-gray-900 font-semibold">Back</Text>
//             </TouchableOpacity>

//             <View className="bg-white/90 rounded-full px-4 py-2">
//               <Text className="text-gray-900 font-semibold">
//                 Live Tracking {FAKE_TRACKING_ENABLED ? "(FAKE)" : ""}
//               </Text>
//             </View>
//           </View>
//         </View>

//         {/* ✅ Full Screen Map */}
//         <View className="flex-1">
//           {!isLoading && (
//             <NativeTrackingMap
//               technician={liveTechnician}
//               client={client}
//               polyline={polyline}
//               height={"100%"}
//               followTechnician={true}
//             />
//           )}
//         </View>

//         {/* ✅ Bottom Info */}
//         <View
//           style={{
//             position: "absolute",
//             left: 0,
//             right: 0,
//             bottom: 0,
//             paddingHorizontal: 16,
//             paddingBottom: insets.bottom + 12,
//           }}
//         >
//           <View className="bg-white rounded-2xl p-4">
//             <Text className="text-gray-900 font-semibold text-base">
//               ETA: {data?.eta || "--"}
//             </Text>
//             <Text className="text-gray-500">
//               Distance: {data?.distance || "--"}
//             </Text>

//             {/* ✅ Optional debug */}
//             <Text className="text-gray-400 text-xs mt-2">
//               Tech:{" "}
//               {liveTechnician
//                 ? `${liveTechnician.lat.toFixed(6)}, ${liveTechnician.lng.toFixed(6)}`
//                 : "--"}
//             </Text>
//           </View>
//         </View>
//       </SafeAreaView>
//     </>
//   );
// }



import React from "react";
import { View, TouchableOpacity, Text, StatusBar } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useRoute } from "@react-navigation/native";

import NativeTrackingMap from "../components/NativeTrackingMap";
import { useGetTrackingQuery } from "../../../redux/api/Booking";
import MapSkeleton from './MapSkeleton'

import io from "socket.io-client";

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
    pollingInterval: 15000, // ✅ fallback refresh (optional)
      refetchOnMountOrArgChange: true,
  });
 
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

{console.log(isLoading ,"isLoading")}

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