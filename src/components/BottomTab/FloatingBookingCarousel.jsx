import React, { useEffect, useRef } from "react";
import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { FlatList } from "react-native-gesture-handler";
import LinearGradient from "react-native-linear-gradient";

const { width } = Dimensions.get("window");
const AUTO_SLIDE_TIME = 3000;

/* 🔥 DUMMY DATA */
const BOOKINGS = [
  { id: "1", title: "AC Service", status: "Technician on the way" },
  { id: "2", title: "Plumber Visit", status: "Scheduled for today" },
  { id: "3", title: "Electrician", status: "Work in progress" },
];

export default function FloatingBookingCarousel() {
  const listRef = useRef(null);
  const indexRef = useRef(0);
  const translateY = useSharedValue(0);

  /* 🔁 AUTO SLIDE (TrendingBanner logic) */
  useEffect(() => {
    const timer = setInterval(() => {
      indexRef.current =
        (indexRef.current + 1) % BOOKINGS.length;

      listRef.current?.scrollToOffset({
        offset: indexRef.current * width,
        animated: true,
      });
    }, AUTO_SLIDE_TIME);

    return () => clearInterval(timer);
  }, []);

  const rStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
        
         
          width: "100%",
          backgroundColor: "white",
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingTop: 10,
          zIndex: 50,
        },
        rStyle,
      ]}
    >
      {/* HEADER */}
      <View className="px-5 mb-2">
      
      </View>

      {/* FULL WIDTH CAROUSEL */}
      <FlatList
        ref={listRef}
        data={BOOKINGS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ width }} className="px-4">
            <PremiumBookingCard item={item} />
          </View>
        )}
      />
    </Animated.View>
  );
}

/* 🔥 CARD */
function PremiumBookingCard({ item }) {
  return (
    < View 
  
 
    >
      {/* Accent */}
      <View
        style={{
          height: 4,
          width: 40,
          backgroundColor: "#2563EB",
          borderRadius: 4,
          marginBottom: 10,
        }}
      />

      {/* Title */}
      <Text className="text-[15px] font-bold text-gray-900">
        {item.title}
      </Text>

      

      {/* Progress */}
    
      {/* CTA */}
      <TouchableOpacity className="mt-3 self-start">
        <Text className="text-blue-600 font-semibold text-[13px]">
          Track live →
        </Text>
      </TouchableOpacity>
    </View>
  );
}
