import { View, Text } from 'react-native'
import React from 'react'
import CurvedCarousel from "../../components/BottomTab/CurvedCarousel";



import { ArcContainer } from "../../components/BottomTab/ArcCarousel";
import ArcCarousel from "../../components//BottomTab/ArcCarousel";
import ArcBackground, { UltraArcCarousel } from "../../components//BottomTab/ArcBackground";

import SegmentedCurvedCarousel from '../../components/BottomTab/CurvedSegment'
const data = [
  { id: "1", title: "Assigned" },
  { id: "2", title: "On Way" },
  { id: "3", title: "Nearby" },
  { id: "4", title: "Arrived" },
  { id: "5", title: "Started" },
];


const Tracking = () => {
  const trackingData = [
    { id: "1", title: "Technician Assigned" },
    { id: "2", title: "On the Way" },
    { id: "3", title: "Nearby" },
    { id: "4", title: "Arrived" },
    { id: "5", title: "Job Started" },
  ];
  return (
    <>

      {/* <CurvedCarousel data={trackingData} /> */}
      {/* <ArcContainer> */}
      <ArcCarousel data={data} />
      {/* </ArcContainer> */}

      


      {/* <View style={{ height: 220, backgroundColor: 'red' }} > */}
        {/* <ArcBackground /> */}
             {/* <ArcCarousel data={data} /> */}
        {/* <UltraArcCarousel data={data} /> */}
      {/* </View> */}

      {/* <View style={{ position: "absolute", bottom: 70, width: "100%" }}>
        <SegmentedCurvedCarousel />
      </View> */}
    </>
  )
}

export default Tracking

