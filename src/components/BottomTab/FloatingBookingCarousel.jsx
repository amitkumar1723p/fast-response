import React, { useEffect, useRef, useState } from "react";
import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { FlatList } from "react-native-gesture-handler";
import LinearGradient from "react-native-linear-gradient";
import { useMyBookingQuery, useMyBookingStatusQuery } from "../../redux/api/bookingApi";
import { useNavigation } from "@react-navigation/native";
import { getSocket } from "../../utils/socket";
import { navigate } from "../../navigation/navigationService";
import { retry } from "@reduxjs/toolkit/query";

const { width } = Dimensions.get("window");
const AUTO_SLIDE_TIME = 3000;

export default function FloatingBookingCarousel({ setenableborderRadius }) {
  const navigation = useNavigation();
  const ALLOWED_STATUSES = ["approved", "dispatch"];
  /* ---------------------------------------------------
     1️⃣ API DATA
  --------------------------------------------------- */
  // const { data } = useMyBookingQuery();
  // const works =
  //   (data?.works ?? []).filter(work =>
  //     ALLOWED_STATUSES.includes(work.status)
  //   );
  const { data } = useMyBookingStatusQuery({
  status: ["approved", "dispatch"],
});
   console.log(data ,"user booking")
  const works =
    (data?.works ?? []).filter(work =>
      ALLOWED_STATUSES.includes(work.status)
    );

  /* ---------------------------------------------------
     2️⃣ REALTIME STORE (KEY = workId)
     {
       [workId]: {
         status,
         eta,
         distance
       }
     }
  --------------------------------------------------- */
  const [realtimeMap, setRealtimeMap] = useState({});

  /* ---------------------------------------------------
     3️⃣ SOCKET LISTENERS (ONE TIME ONLY)
  --------------------------------------------------- */
  useEffect(() => {
    const socket = getSocket();

    // 🔴 ETA + DISTANCE realtime
    socket.on("technician_eta_update", payload => {
      /**
       * payload = {
       *   workId,
       *   eta,        // minutes
       *   distance,   // km
       * }
       */
      if (!payload?.workId) return;

      setRealtimeMap(prev => ({
        ...prev,
        [payload.workId]: {
          ...prev[payload.workId],
          eta: payload.eta,
          distance: payload.distance,
        },
      }));
    });


    socket.on("work_status_update", payload => {
      if (!payload?.workId || !payload?.status) return;

      // ❌ agar allowed nahi hai → card remove
      if (!ALLOWED_STATUSES.includes(payload.status)) {
        setRealtimeMap(prev => {
          const copy = { ...prev };
          delete copy[payload.workId];
          return copy;
        });
        return;
      }

      // ✅ allowed hai → update
      setRealtimeMap(prev => ({
        ...prev,
        [payload.workId]: {
          ...prev[payload.workId],
          status: payload.status,
        },
      }));
    });


    // 🧹 cleanup
    return () => {
      socket.off("technician_eta_update");
      socket.off("work_status_update");
    };
  }, []);

  /* ---------------------------------------------------
     4️⃣ AUTO SLIDE
  --------------------------------------------------- */
  const listRef = useRef(null);
  const indexRef = useRef(0);
  const translateY = useSharedValue(0);

  useEffect(() => {

    if (works?.length>0) {
      setenableborderRadius(false )
    }

    if (!works?.length) {
      return;
    }

    const timer = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % works.length;
      listRef.current?.scrollToOffset({
        offset: indexRef.current * width,
        animated: true,
      });
    }, AUTO_SLIDE_TIME);

    return () => clearInterval(timer);
  }, [works]);

  const rStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  /* ---------------------------------------------------
     5️⃣ UI
  --------------------------------------------------- */
  if (works?.length == 0) {
    return <></>
  }
  return (
    <Animated.View
      style={[
        {
          width: "100%",
          backgroundColor: "#FFFFFF",
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingTop: 10,
          zIndex: 50,
          position: "relative",
        },
        rStyle,
      ]}
    >
      {/* 🔥 CENTER PREMIUM INDICATOR */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: [{ translateX: -24 }],
          width: 48,
          height: 2,
          borderRadius: 2,
        }}
      >
        <LinearGradient
          colors={["#2563EB", "#93C5FD"]}
          style={{ height: "100%", borderRadius: 2 }}
        />
      </View>

      {/* 🔹 CAROUSEL */}
      <FlatList
        ref={listRef}
        data={works}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ width }} className="px-4">
            <PremiumBookingCard
              item={item}
              realtime={realtimeMap[item.id]}
              navigation={navigation}
            />
          </View>
        )}
      />
    </Animated.View>
  );
}

/* =====================================================
   🔥 CARD (STATUS + ETA + CTA LOGIC)
===================================================== */
function PremiumBookingCard({ item, realtime, navigation }) {
  const status = realtime?.status || item.status;
  const eta = realtime?.eta;
  const distance = realtime?.distance;

  const showDispatchButton = status === "dispatch";
  const showApprovedButton = status === "approved";

  const getStatusText = () => {
    if (status === "approved") {
      if (!item?.date) {
        return "Technician will arrive soon";
      }

      const today = new Date();
      const serviceDate = new Date(item.date);

      // time reset (important for correct day diff)
      today.setHours(0, 0, 0, 0);
      serviceDate.setHours(0, 0, 0, 0);

      const diffTime = serviceDate - today;
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        return "Technician arriving today";
      }

      if (diffDays === 1) {
        return "Technician arriving tomorrow";
      }

      if (diffDays > 1) {
        return `Technician arriving in ${diffDays} days`;
      }

      // fallback (past date edge case)
      return "Technician will arrive soon";
    }


    if (status === "dispatch") {
      if (eta && distance) {
        return `On the way • ${distance} • ${eta} min`;
      }
      return "Technician on the way";
    }

    return "";
  };

  return (
    <View
      style={{
        backgroundColor: "#F8FAFC",
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: "#F1F5F9",
      }}
    >
      {/* 🔥 TOP ROW (TEXT + BUTTON) */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* LEFT SIDE */}
        <View style={{ flex: 1, paddingRight: 10 }}>
          {/* TITLE */}
          <Text
            numberOfLines={1}
            className="text-[14px] font-semibold text-gray-900"
          >
            {item.serviceType || item.title}
          </Text>

          {/* STATUS */}
          <Text
            numberOfLines={1}
            className="text-[12px] text-blue-600 mt-1"
          >
            {getStatusText()}
          </Text>
        </View>

        {/* RIGHT SIDE BUTTON */}
        {showApprovedButton && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              navigate('booking-details', {
                workId: item.id, technicianId: item?.assignedTechnician?.technicianId, bookingData: item
              })
            }
            style={{
              backgroundColor: "#E5EDFF",
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 20,
            }}
          >
            <Text className="text-blue-700 font-semibold text-[12px]">
              Details →
            </Text>
          </TouchableOpacity>
        )}

        {showDispatchButton && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate("tracking-map-full", {
                workId: item.id,
                technicianId: item?.assignedTechnician?.technicianId,
              })
            }
            style={{
              backgroundColor: "#2563EB",
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 20,
            }}
          >
            <Text className="text-white font-semibold text-[12px]">
              Track →
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

