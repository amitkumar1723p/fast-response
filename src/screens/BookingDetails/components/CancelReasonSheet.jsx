import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

const reasons = [
  "Wait time is too long",
  "Changed my mind",
  "Technician is not moving",
  "Booked by mistake",
  "Other",
];

export default function CancelReasonSheet({ onConfirm, onKeep }) {
  const [selected, setSelected] = useState(null);

  return (
    <View className="px-4 pb-6">
      {/* TITLE */}
      <Text className="text-xl font-heading text-center mb-2">
        Why are you cancelling?
      </Text>

      {/* DESC */}
      <Text className="text-gray-500 text-center mb-5">
        Please select a reason to help us improve.
      </Text>

      {/* REASONS */}
      {reasons.map((item, index) => {
        const active = selected === item;

        return (
          <TouchableOpacity
            key={index}
            activeOpacity={0.7}
            onPress={() => setSelected(item)}
            className={`flex-row items-center justify-between border rounded-xl px-4 py-4 mb-3 ${
              active ? "border-red-500" : "border-gray-200"
            }`}
          >
            <Text className="text-gray-800">{item}</Text>

            {/* RADIO */}
            <View
              className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
                active ? "border-red-500" : "border-gray-300"
              }`}
            >
              {active && (
                <View className="w-2.5 h-2.5 bg-red-500 rounded-full" />
              )}
            </View>
          </TouchableOpacity>
        );
      })}

      {/* CONFIRM */}
      <TouchableOpacity
        disabled={!selected}
        onPress={() => onConfirm(selected)}
        className={`mt-4 rounded-xl py-4 ${
          selected ? "bg-red-500" : "bg-red-300"
        }`}
      >
        <Text className="text-white text-center font-semibold text-base">
          Confirm Cancellation
        </Text>
      </TouchableOpacity>

      {/* KEEP BOOKING */}
      <TouchableOpacity
        onPress={onKeep}
        className="mt-3 rounded-xl py-4 bg-gray-100"
      >
        <Text className="text-gray-800 text-center font-semibold text-base">
          Keep Booking
        </Text>
      </TouchableOpacity>
    </View>
  );
}
