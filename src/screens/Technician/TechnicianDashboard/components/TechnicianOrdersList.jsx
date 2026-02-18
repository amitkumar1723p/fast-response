import React, { useMemo } from "react";
import { FlatList } from "react-native";
import { useTechnicianAllOrderQuery } from "../../../../redux/api/technicaianApi";
import OrderCard from "./OrderCard";
import OrderListSkeleton from "./OrderListSkeleton";

export default function TechnicianOrdersList({ status }) {

    console.log(status, "status")
    const {
        data,
        isLoading,
        isFetching,
    } = useTechnicianAllOrderQuery();

    const works = data?.works || [];


    // ✅ HOOK HAMESHA RUN HOGA (No matter loading or not)
    const filteredData = useMemo(() => {
        console.log(data, "data")

        if (status === "Total") return works;

        if (status === "Completed")
            return works.filter(w => w.status === "completed");

        if (status === "Active")
            return works.filter(w =>
                ["inprogress", "dispatch"].includes(w.status)
            );

        // if (status === "Upcoming")
        //   return works.filter(w =>
        //     ["approved",  , "open", "dispatch"].includes(w.status)
        //   );

        if (status === "Canceled")
            return works.filter(w => w.status === "canceled");
        if (status === "OnHold")
            return works.filter(w =>
                ["onhold_parts", "rescheduled", "escalated"].includes(w.status)
            );

        return works;

    }, [works, status]);

    // ✅ RETURN AB NICHE AAYEGA
    if (isLoading || isFetching || !data) {
        return <OrderListSkeleton />;
    }

    console.log(filteredData, "filteredData")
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

