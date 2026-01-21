 


import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import WheelPicker from "./WheelPicker";

const hours = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, "0")
);
const minutes = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0")
);
const meridiem = ["AM", "PM"];

export default function TimeSelector({onChange                                            }) {
  const [hour, setHour] = useState("08");
  const [minute, setMinute] = useState("00");
  const [ampm, setAmPm] = useState("AM");
useEffect(() => {
    onChange(`${hour}:${minute} ${ampm}`);
  }, [hour, minute, ampm]);
  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontWeight: "600", marginBottom: 8 }}>
        Select Time
      </Text>

      <View
        style={{
          height: 130,
          borderWidth: 1,
          borderColor: "#3b82f6",
          borderRadius: 12,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* 🔵 CENTER HIGHLIGHT */}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            left: 12,
            right: 12,
            height: 40,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#3b82f6",
            backgroundColor: "#eff6ff",
          }}
        />

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <WheelPicker data={hours} value={hour} onChange={setHour} />
          <Text style={{ fontSize: 18, marginHorizontal: 6 }}>:</Text>
          <WheelPicker data={minutes} value={minute} onChange={setMinute} />
          <WheelPicker
            data={meridiem}
            value={ampm}
            onChange={setAmPm}
            width={80}
          />
        </View>
      </View>

      {/* ✅ FINAL OUTPUT */}
      <Text style={{ marginTop: 10 }}>
        Selected Time: {hour}:{minute} {ampm}
      </Text>
    </View>
  );
}
