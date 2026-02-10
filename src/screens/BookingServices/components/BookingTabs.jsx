import { act } from "react";
import { View, Text, Touchable, TouchableOpacity } from "react-native";


export default function BookingTabs({ active, onPress }) {
   
  return (
    <View className="flex-row border-b border-gray-200">
      <Tab title="Select & Schedule" active={active === "schedule"} onPress={onPress} />
      <Tab title="Confirm & Book" active={active === "confirm"} onPress={onPress} />
    </View>
  );
}



const Tab = ({ title, active, onPress }) => {
   console.log(active ,'active')
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      className="flex-1 items-center py-3"
      disabled={active}
    >
      <Text
        className={`font-body ${active ? "text-blue-600" : "text-gray-400"
          }`}
      >
        {title}
      </Text>

      {active && <View className="h-[2px] w-full bg-blue-600 mt-2" />}
    </TouchableOpacity>
  )
}



