import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import ProgressCard from "./components/ProgressCard";
import OrderStatusStepper from "./components/OrderStatusStepper";
import { SafeAreaView } from "react-native-safe-area-context";
import { removeAuth } from "../../../utils/authStorage";

import TechnicianSummaryStats from "./components/TechnicianSummaryStats";
import TechnicianOrdersList from "./components/TechnicianOrdersList";
import TechnicianProfileCard from './TechnicianProfileCard'
import { requestNotificationPermission } from "../../../services/notificationPermission";
import RunningJobCard from './components/RunningJobCard'
export default function TechnicianDashboard() {

  const [status, setStatus] = useState("Total");

  ///  open notification permission    -- start

  useEffect(() => {
    const timer = setTimeout(() => {
      requestNotificationPermission().then(res =>
        console.log('Notification allowed:', res),
      );
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  /* ---------------- HEADER ---------------- */
  const ListHeader = () => (
    <>
      <Text className="text-[18px] font-heading mx-4 mt-4">
        Today's Jobs
      </Text>
      {/* 🔥 TECHNICIAN PROFILE */}
      <TechnicianProfileCard />
      {/* 🔥 LIVE COUNT */}
      <TechnicianSummaryStats />
      <RunningJobCard />
      {/* 🔥 DAILY PROGRESS (STATIC FOR NOW) */}
      <ProgressCard
        completed={2}
        total={5}
        percent={40}
      />

      {/* 🔥 FILTER */}
      <OrderStatusStepper
        active={status}
        onChange={setStatus}
      />

      <Text className="text-[16px] font-heading mx-4 mt-6 mb-2">
        Total Orders
      </Text>
    </>
  );

  /* ---------------- FOOTER ---------------- */
  const ListFooter = () => (
    <View className="py-6 items-center">
      <Text className="text-gray-500 text-[13px]">
        🎉 You’ve reached the end
      </Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#EEF2FF]">



      {/* 🔥 MAIN LIST */}
      <FlatList

        // 👇 IMPORTANT: dummy data to allow header + body
        data={[{ key: "orders" }]}

        keyExtractor={(item) => item.key}

        ListHeaderComponent={ListHeader}

        // 🔥 API LIST RENDER HERE
        renderItem={() => (
          <TechnicianOrdersList status={status} />
        )}

        ListFooterComponent={ListFooter}

        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />

    </SafeAreaView>
  );
}
