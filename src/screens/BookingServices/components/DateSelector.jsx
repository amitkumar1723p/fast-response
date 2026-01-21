    import { View, Text, ScrollView, TouchableOpacity } from "react-native";
    import { useEffect, useMemo, useState } from "react";

    // const DATES = [
    //   { day: "Mon", date: "12" },
    //   { day: "Tue", date: "13" },
    //   { day: "Wed", date: "14" },
    //   { day: "Thu", date: "15" },
    //   { day: "Fri", date: "16" },
    //   { day: "Sat", date: "16" },
    //     { day: "Sun", date: "16" },
    // ];




    const getNextDates = (days = 7) => {
  const result = [];
  const today = new Date();

  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);

    result.push({
      day: d.toLocaleDateString("en-US", { weekday: "short" }), // Mon
      year: d.getFullYear(),
      date: d.getDate().toString().padStart(2, "0"),             // 01,02
      fullDate: d, // optional (future use)
      month: String(d.getMonth() + 1).padStart(2, "0"),
    });
  }
 
  
  return result;
};



    export default function DateSelector({ onChange }) {
        const DATES = useMemo(() => getNextDates(7), []);
      const [active, setActive] = useState(0);

// 🔥 IMPORTANT: send default date on mount
  useEffect(() => {
    if (DATES.length > 0) {
      const d = DATES[0];

      const formatted = `${d.date}-${String(
        d.fullDate.getMonth() + 1
      ).padStart(2, "0")}-${d.fullDate.getFullYear()}`;

      onChange(formatted);
    }
  }, [DATES, onChange]);

      return (
        <View className="mt-4">
          <Text className="font-heading mb-2">Select Date</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {DATES.map((d, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => {
              setActive(i);
             onChange(`${d.date}-${d.month}-${d.year}`);
            }}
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
