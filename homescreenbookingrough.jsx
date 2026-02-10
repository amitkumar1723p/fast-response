import React, { useEffect, useRef, useState } from "react";
import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { FlatList } from "react-native-gesture-handler";
import LinearGradient from "react-native-linear-gradient";
import { useMyBookingQuery } from "../../redux/api/bookingApi";
import { useNavigation } from "@react-navigation/native";
import { getSocket } from "../../utils/socket";

const { width } = Dimensions.get("window");
const AUTO_SLIDE_TIME = 3000;

export default function FloatingBookingCarousel() {
  const navigation = useNavigation();

  /* ---------------------------------------------------
     1️⃣ API DATA
  --------------------------------------------------- */
  const { data } = useMyBookingQuery();
  const works = data?.works ?? [];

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

    // 🔴 WORK STATUS realtime
    socket.on("work_status_update", payload => {
      /**
       * payload = {
       *   workId,
       *   status, // open | dispatch | inprogress | confirm | completed
       * }
       */
      if (!payload?.workId || !payload?.status) return;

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
    if (!works.length) return;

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
  // 🔹 realtime override
  const status = realtime?.status || item.status;
  const eta = realtime?.eta;
  const distance = realtime?.distance;

  /* ---------------- STATUS TEXT ---------------- */
 const getStatusText = () => {
  switch (status) {
    case "open":
      // 🔵 job create ho chuki hai
      return "Waiting for technician approval";

    case "approved":
      // 🟢 technician ne accept kar liya
      return "Technician accepted the job";

    case "dispatch":
      if (eta && distance) {
        return `On the way • ${distance} • ${eta} min`;
      }
      return "Technician on the way";

    case "inprogress":
      return "Work started";

    case "confirm":
      return "Payment done";

    case "completed":
      return "Work completed";

    default:
      return "Booking confirmed";
  }
};


  const showTrackLive =
    status === "dispatch" || status === "inprogress";

  return (
    <View
      style={{
        backgroundColor: "#F8FAFC",
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: "#F1F5F9",
      }}
    >
      {/* TITLE */}
      <Text className="text-[15px] font-bold text-gray-900">
        {item.serviceType || item.title}
      </Text>

      {/* BOOKING ID */}
      <Text className="text-[11px] text-gray-400 mt-0.5">
        Booking ID • {item.token || item.id}
      </Text>

      {/* DATE */}
      <Text className="text-[12px] text-gray-500 mt-1">
        {new Date(item.createdAt).toDateString()}
      </Text>

      {/* 🔥 STATUS (REALTIME) */}
      <Text className="text-[12px] text-blue-600 mt-1">
        {getStatusText()}
      </Text>

      {/* 🔥 TRACK LIVE */}
      {showTrackLive && (
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate("tracking-map-full", {
              workId: item.id,
              technicianId: item?.assignedTechnician?.technicianId,
            })
          }
          style={{
            marginTop: 10,
            backgroundColor: "#2563EB",
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 999,
            alignSelf: "flex-start",
          }}
        >
          <Text className="text-white font-semibold text-[13px]">
            {status === "inprogress"
              ? "View live work →"
              : "Track live →"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
