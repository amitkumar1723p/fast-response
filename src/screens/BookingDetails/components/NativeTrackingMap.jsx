import React from "react";
import { requireNativeComponent, View } from "react-native";

const NativeMap = requireNativeComponent("NativeTrackingMap");

export default function NativeTrackingMap({
  technician,
  client,
  polyline,
  height = 300,
}) {
    console.log(polyline ,"polyline")
    console.log("technician" ,technician)
    console.log(client ,"client")
      //  console.log(technician ,client , polyline ,height , "height") 
  return (
    <View style={{ height, borderRadius: 20, overflow: "hidden" }}>
      <NativeMap
        style={{ flex: 1 }}
        technician={technician ? JSON.stringify(technician) : ""}
        client={client ? JSON.stringify(client) : ""}
        polyline={polyline || "heelo"}
      />
    </View>
  );
}
