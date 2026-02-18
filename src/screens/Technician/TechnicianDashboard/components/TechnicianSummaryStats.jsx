import React from "react";
import { View, ActivityIndicator } from "react-native";
import StatCard from "../components/StatCard";
import { useTechnicianDataCountQuery } from "../../../../redux/api/technicaianApi";
 import TechnicianStatShimmer from './TechnicianStatShimmer'
export default function TechnicianSummaryStats() {

  const {
    data,
    isLoading,
    isFetching,
    isError,
  } = useTechnicianDataCountQuery();

    console.log(data ,"data")
  // Skeleton Loader 💎 Premium Feel
 if (isLoading || isFetching || !data) {
      return <TechnicianStatShimmer />;
  }

  if (isError || !data) return null;

  const summary = data.summary;

  return (
    <View className="flex-row mt-4 px-2">

      <StatCard
        label="Total Orders"
        value={summary.totalWorkCount}
        border="border-yellow-400"
        icon="receipt-outline"
        iconBg="#FEF3C7"
        iconColor="#F59E0B"
      />

      <StatCard
        label="Active"
        value={summary.activeCount}
        border="border-indigo-400"
        icon="flash-outline"
        iconBg="#E0E7FF"
        iconColor="#6366F1"
      />

      <StatCard
        label="Completed"
        value={summary.completedCount}
        border="border-green-400"
        icon="checkmark-done-outline"
        iconBg="#DCFCE7"
        iconColor="#22C55E"
      />

      <StatCard
        label="Canceled"
        value={summary.rejectedCount}
        border="border-red-400"
        icon="close-circle-outline"
        iconBg="#FEE2E2"
        iconColor="#EF4444"
      />

    </View>
  );
}
