import React from "react";
import { View, StyleSheet, Text } from "react-native";
import ArcCarousel from "../../components/BottomTab/ArcCarousel";
import TrackingMapFullScreen from "../BookingDetails/components/TrackingMapFullScreen";

const trackingSteps = [
  { id: "1", title: "Assigned" },
  { id: "2", title: "On Way" },
  { id: "3", title: "Nearby" },
 { id: "3", title: "Nearby" },
 { id: "3", title: "Nearby" },
 { id: "3", title: "Nearby" },
 { id: "3", title: "Nearby" },
 { id: "3", title: "Nearby" },
  //   { id: "5", title: "Started" },
];

export default function Tracking() {
  const [activeStep, setActiveStep] = React.useState(trackingSteps[0]);
  return (

    <>
     
  <View style={{position:'relative'}}>

  </View>

      <TrackingMapFullScreen />
      

    
       

        <View style={{ paddingBottom: 20, height: 200     ,bottom:0}}>
          <ArcCarousel data={trackingSteps}
            onItemChange={setActiveStep} />
        </View>
      

 

    </>
  );
}

const styles = StyleSheet.create({
  arcWrapper: {
    position: "absolute",
    bottom: 75, // 👈 bottom tab height
    width: "100%",
    height: 140,
    pointerEvents: "box-none",
  },
});
