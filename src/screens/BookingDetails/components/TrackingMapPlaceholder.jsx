import { useRoute } from "@react-navigation/native";
import React, { useEffect } from "react";
import { View, Text, useWindowDimensions } from "react-native";

import NativeTrackingMap from "../components/NativeTrackingMap";
import { useGetTrackingQuery } from "../../../redux/api/Booking";
import TrackingFooterContent from "./TrackingFooterContent";
import { getSocket } from "../../../utils/socket";

const TrackingMapPlaceholder = () => {
  const route = useRoute();
  const { workId, technicianId ,bookingData } = route.params || {};
  
  const { height, width } = useWindowDimensions();
  const isLandscape = width > height;

  const mapHeight = isLandscape ? height * 0.55 : height * 0.40;

  // ✅ RTK Query call
  const { data, isLoading, isError } = useGetTrackingQuery(workId, {
    skip: !workId,
    // pollingInterval: 15000, // ✅ 15 sec me refresh (optional)
  });




  // ✅ backend response se data
  const technician = data?.technician?.coordinates || null;
  const client = data?.client?.coordinates || null;
  const polyline = data?.polyline || "";
  const [liveTechnician, setLiveTechnician] = React.useState(null);

  useEffect(() => {
    const socket = getSocket();
    const eventName = `track-${technicianId}`;

    socket.on(eventName, (payload) => {
      if (payload?.lat && payload?.lng) {
        setLiveTechnician({
          lat: payload.lat,
          lng: payload.lng,
        });

      }
    });
    return () => {
      socket.off(eventName);
    };
  }, [technicianId])


  // ✅ 1) Initial technician set (first time map load)
  React.useEffect(() => {
    if (technician) {
      setLiveTechnician(technician);
    }
  }, [technician]);

  if (isLoading) {
    return (
      <View style={{ height: mapHeight }} className="bg-gray-200 rounded-2xl items-center justify-center">
        <Text>Loading Map...</Text>
      </View>
    );
  }

  // if (isError) {
  //   console.log(isError, "isError")
  //   return (
  //     <View style={{ height: mapHeight }} className="bg-gray-200 rounded-2xl items-center justify-center">
  //       <Text>Tracking Error</Text>
  //     </View>
  //   );
  // }
 


  return (
    <View className="flex-1">

      {/* 🗺️ MAP */}
      <View style={{ height: mapHeight }}  >
        <NativeTrackingMap
          technician={liveTechnician}
          client={client}
          polyline={polyline}
          height={mapHeight}
        />
      </View>

      {/* 🔥 FAKE BOTTOM SHEET (Uber style UI) */}
      <View
        style={{
          paddingTop: 40,
          marginLeft: -16,   // 👈 overlap px-4
          marginRight: -16,
          backgroundColor: "white",
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          paddingTop: 8,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -6 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          elevation: 12,
        }}
      >
        {/* 👇 Drag Handle (UI only) */}
        <View style={{ alignItems: "center", marginBottom: 8 }}>
          <View
            style={{
              width: 48,
              height: 5,
              borderRadius: 999,
              backgroundColor: "#E5E7EB",
            }}
          />
        </View>
 { console.log(bookingData ,"bookingData")}
        {/* 👇 Content */}
        <TrackingFooterContent workId={workId} technicianId={technicianId} data={data} bookingData ={bookingData}  />
      </View>

    </View>

  )

  //   return (


  //     <View className="flex-1">










};

export default TrackingMapPlaceholder;