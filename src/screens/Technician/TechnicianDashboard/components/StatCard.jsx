import { View, Text } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function StatCard({
  label,
  value,
  border,
  icon,
  iconBg,
  iconColor
}) {
  return (
    <View className={`flex-1 bg-white rounded-2xl p-4 mx-1 border ${border} shadow-md items-center`}>

      {/* ICON */}
      <View
        className="w-9 h-9 rounded-full items-center justify-center mb-2"
        style={{ backgroundColor: iconBg }}
      >
        <Ionicons name={icon} size={16} color={iconColor} />
      </View>

      {/* VALUE */}
      <Text className="text-[20px] font-heading text-center">
        {value}
      </Text>

      {/* LABEL */}
      <Text className="text-[12px] font-body text-center text-gray-500 mt-1">
        {label}
      </Text>

    </View>
  );
}
