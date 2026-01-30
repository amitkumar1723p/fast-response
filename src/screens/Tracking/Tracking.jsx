import React, { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import ArcCarousel from "../../components/BottomTab/ArcCarousel";
import ArcBackground from '../../components/BottomTab/ArcBackground'
import CurvedCarousel from '../../components/BottomTab/CurvedCarousel'
import TrackingMapFullScreen from "../BookingDetails/components/TrackingMapFullScreen";
import { useMyBookingQuery } from "../../redux/api/bookingApi";
import { ColorSpace } from "react-native-reanimated";
const trackingSteps = [
];


export default function Tracking() {

  const [selectedWork, setSelectedWork] = React.useState(null);
  const { data } = useMyBookingQuery();

  const works = data?.works ?? [];
  console.log(data, 'data')
  const trackingSteps = React.useMemo(() => {
    return works.map((item, index) => ({
      id: item?.id || String(index),
      title: item?.token,
      workId: item?.id,
      technicianId: item?.assignedTechnician?.technicianId, // backend se jo aa raha ho
    }));
  }, [works]);



 






  return (

    <>

      <TrackingMapFullScreen
        MainScreenWorkId={selectedWork?.workId}
        MainScreenTechnicianId={selectedWork?.technicianId}
      />








      <CurvedCarousel data={trackingSteps} setSelectedWork={setSelectedWork} />






    </>
  );
}


