import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import StatCard from "./components/StatCard";
import ProgressCard from "./components/ProgressCard";
import OrderCard from "./components/OrderCard";
import OrderStatusStepper from "./components/OrderStatusStepper";
import { dashboardData } from "./fakeData";
import { SafeAreaView } from "react-native-safe-area-context";
import { removeAuth } from "../../../utils/authStorage";

export default function TechnicianDashboard() {

  const { stats, progress, orders } = dashboardData;
  const [status, setStatus] = useState("Total");

  const ITEM_HEIGHT = 120; // 👈 IMPORTANT

  const renderItem = useCallback(({ item }) => {
    return <OrderCard item={item} />;
  }, []);
  const ListFooter = () => {
    return (
      <View className="py-6 items-center">
        <Text className="text-gray-500 text-[13px]">
          🎉 You’ve reached the end
        </Text>
      </View>
    );
  };
  const ListHeader = () => (
    <>
      <Text className="text-[18px] font-heading mx-4 mt-4">
        Today's Jobs
      </Text>

      <View className="flex-row mt-4 px-2">

        <StatCard
          label="Total Orders"
          value={stats.totalOrders}
          border="border-yellow-400"
          icon="receipt-outline"
          iconBg="#FEF3C7"
          iconColor="#F59E0B"
        />

        <StatCard
          label="Active"
          value={stats.active}
          border="border-indigo-400"
          icon="flash-outline"
          iconBg="#E0E7FF"
          iconColor="#6366F1"
        />

        <StatCard
          label="Completed"
          value={stats.completed}
          border="border-green-400"
          icon="checkmark-done-outline"
          iconBg="#DCFCE7"
          iconColor="#22C55E"
        />

        <StatCard
          label="Canceled"
          value={stats.canceled}
          border="border-red-400"
          icon="close-circle-outline"
          iconBg="#FEE2E2"
          iconColor="#EF4444"
        />

      </View>


      <ProgressCard {...progress} />

      <OrderStatusStepper
        active={status}
        onChange={setStatus}
      />

      <Text className="text-[16px] font-heading mx-4 mt-6 mb-2">
        Total Orders
      </Text>
    </>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#EEF2FF]">
      <TouchableOpacity className="bg-white rounded-2xl mt-4 p-4 flex-row items-center shadow-sm" onPress={

        async () => {

          await removeAuth();

        }}>
        <Ionicons name="log-out-outline" size={20} color="red" />
        <Text className="ml-3 text-red-600 font-heading text-sm">
          Logout
        </Text>
      </TouchableOpacity>
      <FlatList
        data={orders}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}   // 👈 ADD THIS
        // 🔥 Virtualization tuning
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={5}
        removeClippedSubviews={true}

        // 🚀 TURBO SCROLL
        getItemLayout={(data, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}

        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />

    </SafeAreaView>
  );
}
