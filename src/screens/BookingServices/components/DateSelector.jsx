import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useState } from "react";

const DATES = [
  { day: "Mon", date: "12" },
  { day: "Tue", date: "13" },
  { day: "Wed", date: "14" },
  { day: "Thu", date: "15" },
  { day: "Fri", date: "16" },
   { day: "Sat", date: "16" },
    { day: "Sun", date: "16" },
];

export default function DateSelector() {
  const [active, setActive] = useState(2);

  return (
    <View className="mt-4">
      <Text className="font-heading mb-2">Select Date</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {DATES.map((d, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => setActive(i)}
            className={`mr-2 px-4 py-2 rounded-lg border ${
              active === i
                ? "border-blue-600 bg-blue-50"
                : "border-gray-200"
            }`}
          >
            <Text
              className={`text-center text-xs ${
                active === i ? "text-blue-600" : "text-gray-600"
              }`}
            >
              {d.day}
            </Text>
            <Text
              className={`text-center font-heading ${
                active === i ? "text-blue-600" : "text-gray-800"
              }`}
            >
              {d.date}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
