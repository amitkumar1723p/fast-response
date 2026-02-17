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
    <View
      className={`flex-1 bg-white rounded-2xl px-2 py-3 mx-1 border ${border} shadow-md items-center justify-center`}
      style={{
        minWidth: 70   // 👈 3333 ke liye space fix
      }}
    >

      {/* ICON */}
      <View
        className="w-9 h-9 rounded-full items-center justify-center mb-2"
        style={{ backgroundColor: iconBg }}
      >
        <Ionicons name={icon} size={16} color={iconColor} />
      </View>

      {/* VALUE */}
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.6}
        className="text-[20px] font-heading text-center"
      >
        {value}
      </Text>

      {/* LABEL */}
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        className="text-[11px] font-body text-center text-gray-500 mt-1"
      >
        {label}
      </Text>

    </View>
  );
}
