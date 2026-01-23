import { useRoute } from "@react-navigation/native";
import React from "react";
import { View, Text, useWindowDimensions } from "react-native";

import NativeTrackingMap from "../components/NativeTrackingMap"; 
import { useGetTrackingQuery } from "../../../redux/api/Booking";

const TrackingMapPlaceholder = () => {
  const route = useRoute();
  const { workId } = route.params;
  const { height, width } = useWindowDimensions();
  const isLandscape = width > height;

  const mapHeight = isLandscape ? height * 0.55 : height * 0.40;

  // ✅ RTK Query call
  const { data, isLoading, isError } = useGetTrackingQuery(workId, {
    skip: !workId,
    pollingInterval: 15000, // ✅ 15 sec me refresh (optional)
  });
 
  if (isLoading) {
    return (
      <View style={{ height: mapHeight }} className="bg-gray-200 rounded-2xl items-center justify-center">
        <Text>Loading Map...</Text>
      </View>
    );
  }

  if (isError) {
      console.log(isError ,"isError")
    return (
      <View style={{ height: mapHeight }} className="bg-gray-200 rounded-2xl items-center justify-center">
        <Text>Tracking Error</Text>
      </View>
    );
  }

  // ✅ backend response se data
  const technician = data?.technician?.coordinates || null;
  const client = data?.client?.coordinates || null;
  const polyline = data?.polyline || "";

  return (
    <View style={{ height: mapHeight }} className="rounded-2xl overflow-hidden">
      <NativeTrackingMap
        technician={technician}
        client={client}
        polyline={polyline}
        height={mapHeight}
      />
    </View>
  );
};

export default TrackingMapPlaceholder;
