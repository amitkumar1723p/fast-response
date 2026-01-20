import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function ProfessionalInlineCard({
  highlight,
  buttonText = "Confirm",
  onPress,
}) {
  return (
    <View
      className={`flex-row items-center p-3 rounded-xl mb-3 ${
        highlight ? "bg-blue-50" : "bg-white border border-gray-200"
      }`}
    >
      <View className="w-12 h-12 bg-gray-300 rounded-full" />

      <View className="flex-1 ml-3">
        <Text className="font-heading">Rahul Sharma</Text>
        <View className="flex-row items-center">
          <Ionicons name="star" size={14} color="#FACC15" />
          <Text className="text-xs ml-1">4.3 · 312 jobs</Text>
        </View>
        <Text className="text-xs text-gray-500">ETA: 25 mins</Text>
      </View>

      <TouchableOpacity
        onPress={onPress}
        className={`px-4 py-1 rounded-full ${
          highlight ? "bg-blue-600" : "border border-blue-600"
        }`}
      >
        <Text
          className={`text-xs ${
            highlight ? "text-white" : "text-blue-600"
          }`}
        >
          {buttonText}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
