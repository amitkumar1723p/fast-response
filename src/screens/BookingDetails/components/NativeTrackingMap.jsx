  import React from "react";
  import { requireNativeComponent, View } from "react-native";

  const NativeMap = requireNativeComponent("NativeTrackingMap");

  export default function NativeTrackingMap({
    technician,
    client,
    polyline,
    height = 300,
    followTechnician = false, // ✅ add
  }) {
       
 
    return (
      <View style={{ height, borderRadius: 20, overflow: "hidden" }}>
        <NativeMap
          style={{ flex: 1 }}
          technician={technician ? JSON.stringify(technician) : ""}
          client={client ? JSON.stringify(client) : ""}
          polyline={polyline || ""}
          followTechnician={followTechnician}  // ✅ add
          googleApiKey={"AIzaSyBCL1YSGdoJrvFfOqWso1fyQUcaYVm6qMw"} // ✅ yaha paste
        />
      </View>
    );
  }
