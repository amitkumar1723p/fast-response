// import React from "react";
// import { View, TouchableOpacity, Text, StatusBar } from "react-native";
// import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { useRoute } from "@react-navigation/native";

// import NativeTrackingMap from "../components/NativeTrackingMap";
// import { useGetTrackingQuery } from "../../../redux/api/Booking";

// import io from "socket.io-client";

// const BASE_URL = "https://5ab6486fe834.ngrok-free.app";

// export default function TrackingMapFullScreen({ navigation }) {
//   const route = useRoute();
//   const { workId , technicianId } = route.params;
//   const insets = useSafeAreaInsets();

//   // ✅ Live technician location
//   const [liveTechnician, setLiveTechnician] = React.useState(null);

//   // ✅ RTK query for initial data (polyline + ETA + distance)
//   const { data, isLoading } = useGetTrackingQuery(workId, {
//     skip: !workId,
//     pollingInterval: 15000, // ✅ fallback refresh (optional)
//   });
//   const technician = data?.technician?.coordinates || null;
//   const client = data?.client?.coordinates || null;
//   const polyline = data?.polyline || "";
//   // ✅ 1) Initial technician set (first time map load)
//   React.useEffect(() => {
//     if (technician) {
//       setLiveTechnician(technician);
//     }
//   }, [technician]);



// // ✅ 2) Socket connect for realtime updates. -- working code  
// React.useEffect(() => {
//   if (!technicianId) return; // ✅ jab tak technicianId na ho tab tak socket mat lagao

//   const socket = io(BASE_URL, {
//     transports: ["websocket"],
//      reconnection: true,
//   reconnectionAttempts: 10,
//   reconnectionDelay: 1000,
//   });

//   socket.on("connect", () => {
//     console.log("✅ socket connected:", socket.id);
//   });
           
//   // ✅ Backend is event pe emit kar raha hai: track-${technicianId}
//   const eventName = `track-${technicianId}`;  
//    console.log(`track-${technicianId}`)

//   socket.on(eventName, (payload) => {
//      console.log(payload ,"payload")
//      console.log('start fetch  technician lat and long .......')
//     // payload: { lat, lng, time, workId }
//     if (payload?.lat && payload?.lng) {
//       setLiveTechnician({ lat: payload.lat, lng: payload.lng });
//     }
//   });

//   socket.on("disconnect", () => {
//     console.log("❌ socket disconnected");
//   });

// socket.on("connect_error", (err) => {
//   console.log("❌ connect_error:", err);
// });

  

//   return () => {
//     socket.off(eventName); // ✅ clean listener
//     socket.disconnect();
//   };
// }, [technicianId]);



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
//               <Text className="text-gray-900 font-semibold">Live Tracking</Text>
//             </View>
//           </View>
//         </View>

//         {/* ✅ Full Screen Map */}
//         <View className="flex-1">
//           {!isLoading && (
//             <NativeTrackingMap
//               technician={liveTechnician} // ✅ realtime marker movement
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
//           </View>
//         </View>
//       </SafeAreaView>
//     </>
//   );
// }


// // io.emit(`track-${technicianId}`, {
// //   lat,
// //   lng,
// //   polyline,     // ✅ add this
// //   eta,          // ✅ optional
// //   distance      // ✅ optional
// // });
 

// // socket.on(eventName, (payload) => {
// //   if (payload?.lat != null && payload?.lng != null) {
// //     setLiveTechnician({ lat: payload.lat, lng: payload.lng });
// //   }

// //   if (payload?.polyline) {
// //     setLivePolyline(payload.polyline); // ✅ new polyline state
// //   }
// // });


import { io } from "socket.io-client";

let socket = null;

export const connectSocket = (token) => {
  if (!token) return null;
  if (socket) return socket; 

  socket = io("https://react-native-pz5p.onrender.com", {
    auth: { token },
    transports: ["polling", "websocket"], 
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    timeout: 20000,
    autoConnect: true,
  });

  socket.on("connect", () => {
    console.log(" Socket Connected:", socket.id);
  });

  socket.on("connect_error", (err) => {
    console.error(" Socket Error:", err.message);
  });

  socket.on("disconnect", (reason) => {
    console.warn(" Socket Disconnected:", reason);
  });

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
};



exports.trackTechnician = async (req, res) => {
  try {
    const { workId } = req.params;
    const work = await Work.findById(workId).populate("assignedTechnician");

    if (!work || !work.assignedTechnician) {
      return res.status(404).json({ message: "Technician not assigned yet" });
    }

    const technician = work.assignedTechnician;
    const client = await User.findById(work.client);


    const clientLat = work.coordinates?.lat || client.coordinates?.lat;
    const clientLng = work.coordinates?.lng || client.coordinates?.lng;

    if (
      !technician.coordinates?.lat ||
      !technician.coordinates?.lng ||
      !clientLat ||
      !clientLng
    ) {
      return res.status(400).json({
        message: "Missing coordinates for route calculation",
      });
    }

    const googleKey = process.env.GOOGLE_MAPS_API_KEY;
    const origin = `${technician.coordinates.lat},${technician.coordinates.lng}`;
    const destination = `${clientLat},${clientLng}`;

    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&mode=driving&alternatives=true&key=${googleKey}`;

    const response = await axios.get(url);
    const data = response.data;

    if (data.status !== "OK") {
      return res.status(400).json({
        message: `Google Directions API error: ${data.status}`,
      });
    }

 
    const selectedRouteIndex = work.selectedRouteIndex ?? 0;

    const route = data.routes[selectedRouteIndex];
    const leg = route.legs[0];

    const etaSeconds = leg.duration.value;
    const distanceText = leg.distance.text;
    const minutes = Math.round(etaSeconds / 60);

    res.status(200).json({
      technician: {
        name: technician.name,
        coordinates: technician.coordinates,
        lastUpdate: technician.lastLocationUpdate,
        liveStatus: work.status,
      },
      client: {
        name: client.name,
        coordinates: { lat: clientLat, lng: clientLng },
      },

      eta: `${minutes} minutes`,
      distance: distanceText,
      
      
      
      


      polyline: route.overview_polyline.points,

      allRoutes: data.routes.map((r, i) => ({
        index: i,
        summary: r.summary,
        distance: r.legs[0].distance.text,
        duration: r.legs[0].duration.text,
      })),
    });

  } catch (err) {
    console.error("Track Technician Error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};
	
  
  
  
//   curl --location 'http://192.168.1.53/v1/sales-service/sales-order' \
// --header 'Content-Type: application/json' \
// --data '{
//   "header": {
//     "id": 2001,
//     "type": "SO",
//     "sub_type": "NR",

//     "customer_order_number": "PO-9901",
//     "customer_order_date": "2026-01-29T10:00:00.000Z",
//     "quotation_id": 25,
//     "customer_code": "CUST0001",
//     "salesman_code": "SAL00001",
//     "batch_flag": "N",
//     "basic_amount": 300000,
//     "total_amount_domestic_currency": 300000,
//     "total_amount_customer_currency": 300000,
//     "discount_type": "P",
//     "discount_value": 2,
//     "exchange_rate": 1,
//     "order_status": "OP",
//     "credit_amount": "Y",
//     "credit_amount_auth": "N",
//     "amendment_serial_number": 0,
//     "authorized_by": null,
//     "authorized_at": null,
//     "internal_order_year": "2026",
//     "internal_order_group": "SO01",
//     "location_id": 1,
//     "internal_order_number": "AUTO",
//     "internal_order_date": "2026-01-29T10:00:00.000Z",
//     "customer_type": "REG",
//     "from_location_id": 1,
//     "sales_order_type": "STD",
//     "mode_of_dispatch": "ROAD",
//     "lc_detail_yes_or_no": false,
//     "bg_detail_yes_or_no": false,
//     "created_by": 1,
//     "agent_yes_or_no": false,
//     "project_id": 10,
//     "project_name": "Metro Rail Project",
//     "delivery_date": "2026-02-25T00:00:00.000Z",
//     "currency_code": "INR",
//     "is_free_supply": false,
//     "is_returnable": false,
//     "bill_to": "CUST0001",
//     "bill_to_credit_limit": 500000,
//     "bill_to_account_balance": 100000,
//     "credit_days": 30
//   },

//   "items": [
//     {
//       "id": 201,
//       "customer_code": "CUST0001",
//       "type": "SO",
//       "year": "2026",
//       "group": "SO01",
//       "location_id": 1,
//       "number": "AUTO",
//       "order_no": "PO-9901",
//       "model_no": "MDL001",
//       "sales_item_code": "ITEM001",
//       "quantity": 15,
//       "order_type": "NR",
//       "delivery_qty": 15,
//       "delivery_date": "2026-02-25T00:00:00.000Z",
//       "ship_code": "SHIP01",
//       "amendment_year": "2026",
//       "amendment_group": "SO01",
//       "amendment_no": "0",
//       "oaf_qty": 15,
//       "sjo_qty": 0,
//       "line_id": 1,
//       "item_line_no": 1
//     }
//   ],

//   "unit_details": [
//     {
//       "id": 501,
//       "sales_order_id": 2001,
//       "sales_item_code": "ITEM001",
//       "internal_item_code": "COMP001",
//       "relation_type": "RM",
//       "configuration_type": "CF",
//       "show_at_marketing_side": true,
//       "quantity": 2
//     },
//     {
//       "id": 502,
//       "sales_order_id": 2001,
//       "sales_item_code": "ITEM001",
//       "internal_item_code": "COMP002",
//       "relation_type": "RM",
//       "configuration_type": "CF",
//       "show_at_marketing_side": false,
//       "quantity": 1
//     }
//   ]
// }
// '