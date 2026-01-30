import React from "react";
import { View, Text, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default function TrackingTriangle({ data }) {
  return (
    <View
      style={{
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-evenly", // 👈 fixed spacing
        alignItems: "center",
      }}
    >
      {data.map((item) => (
        <View
          key={item.id}
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: "#2563EB",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 12 }}>
            {item.title}
          </Text>
        </View>
      ))}
    </View>
  );
}
