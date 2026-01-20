import { View, Text } from "react-native";

export default function BookingTabs({ active }) {
  return (
    <View className="flex-row border-b border-gray-200">
      <Tab title="Select & Schedule" active={active === "schedule"} />
      <Tab title="Confirm & Book" active={active === "confirm"} />
    </View>
  );
}

const Tab = ({ title, active }) => (
  <View className="flex-1 items-center py-3">
    <Text
      className={`font-body ${
        active ? "text-blue-600" : "text-gray-400"
      }`}
    >
      {title}
    </Text>
    {active && <View className="h-[2px] w-full bg-blue-600 mt-2" />}
  </View>
);
