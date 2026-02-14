import React from "react";
import { View } from "react-native";
import NativeTrackingMap from "../../BookingDetails/components/NativeTrackingMap";
import TechnicianBottomActions from "./TechnicianBottomActions";

const TechnicianLiveMap = ({
  technician,
  client,
  polyline,
  mapHeight
}) => {

  return (
    <View className="flex-1">

      <NativeTrackingMap
        technician={technician}
        client={client}
        polyline={polyline}
        height={mapHeight}
      />

      {/* MOBILE BOTTOM ACTIONS */}
      <View className="absolute bottom-0 w-full">
        <TechnicianBottomActions/>
      </View>

    </View>
  );
};

export default TechnicianLiveMap;
