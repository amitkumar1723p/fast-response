import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

const STEPS = ["Total", "Active", "Completed", "Canceled"];

export default function OrderStatusStepper({ active, onChange }) {
  return (
    <View className="flex-row mx-4 mt-4 bg-white rounded-xl overflow-hidden">
      {STEPS.map((step, index) => {
        const isActive = active === step;

        return (
          <TouchableOpacity
            key={step}
            onPress={() => onChange(step)}
            className={`flex-1 py-3 items-center ${
              isActive ? "bg-indigo-600" : "bg-white"
            }`}
          >
            <Text
              className={`text-[13px] font-semibold ${
                isActive ? "text-white" : "text-gray-700"
              }`}
            >
              {step}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
