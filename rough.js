import React from "react";
import { View, StyleSheet ,Text } from "react-native";
import ArcCarousel from "../../components/BottomTab/ArcCarousel";
import ArcBackground from '../../components/BottomTab/ArcBackground'
import CurvedCarousel from '../../components/BottomTab/CurvedCarousel'
 import CurvedSegment from "../../components/BottomTab/CurvedSegment";
import TrackingMapFullScreen from "../BookingDetails/components/TrackingMapFullScreen";
const trackingSteps = [
  { id: "1", title: "Assigned" },
  { id: "2", title: "On Way" },
  { id: "3", title: "Nearby" },
  { id: "4", title: "Arrived" },
//   { id: "5", title: "Started" },
];

export default function Tracking() {
    const [activeStep, setActiveStep] = React.useState(trackingSteps[0]);
  return (

    <> 
     {/* <View style={{ flex: 1 }}> */}
      
      {/* 🔹 Map / main content */}
      {/* <View style={{ flex: 1, backgroundColor: "#f3f4f6" }} /> */}

      {/* 🔥 ARC ABOVE BOTTOM TAB */}
      {/* <View style={styles.arcWrapper}> */}
       
      {/* </View> */}
   <TrackingMapFullScreen />

   
     {/* </View> */}
<CurvedSegment />

    <View style={{ flex: 1 }}>
  
  <View style={{ flex: 1 }} />
<View  >
  <Text  >
    {activeStep.title}
  </Text>
</View>
  
  <View style={{ paddingBottom: 20 ,     height: 150  }}>
    <ArcCarousel data={trackingSteps}  
     onItemChange={setActiveStep}/>



  </View>
    <ArcBackground />

</View>
 
<CurvedCarousel  data={trackingSteps}/>

<View style={{ height: 11 ,flex:1 , border:"red" ,borderWidth:2 ,borderBlockColor:'red'}} >
  <ArcCarousel
    data={trackingSteps}
    onItemChange={setActiveStep}
  />
</View>


     {/* <ArcCarousel data={trackingSteps} /> */}
     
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
