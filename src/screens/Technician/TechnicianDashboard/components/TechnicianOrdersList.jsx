import React, { useMemo } from "react";
import { FlatList } from "react-native";
import { useTechnicianAllOrderQuery } from "../../../../redux/api/technicaianApi";
import OrderCard from "./OrderCard";
import OrderListSkeleton from "./OrderListSkeleton";

export default function TechnicianOrdersList({ status }) {

  // 🔥 API CALL
  const {
    data,
    isLoading,
    isFetching,
  } = useTechnicianAllOrderQuery();

  // 🔥 LOADING STATE
  if (isLoading || isFetching) {
    return <OrderListSkeleton />;
  }

  const works = data?.works || [];

  // 🔥 FILTER BASED ON STATUS
  const filteredData = useMemo(() => {

    if (status === "Total") return works;

    if (status === "Completed")
      return works.filter(w => w.status === "completed");

    if (status === "Active")
      return works.filter(w =>
        ["inprogress", "payment_done", "confirm"].includes(w.status)
      );

    if (status === "Upcoming")
      return works.filter(w =>
        ["approved", "on_the_way", "open", "dispatch"].includes(w.status)
      );

    if (status === "OnHold")
      return works.filter(w =>
        ["onhold_parts", "rescheduled", "escalated"].includes(w.status)
      );

    return works;

  }, [works, status]);

  // 🔥 RENDER LIST
  return (
    <FlatList
      data={filteredData}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => (
        <OrderCard item={item} />
      )}
      showsVerticalScrollIndicator={false}
      initialNumToRender={6}
      windowSize={5}
    />
  );
}
