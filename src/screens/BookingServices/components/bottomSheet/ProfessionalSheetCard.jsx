import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function ProfessionalSheetCard() {
  return (
    <View className="flex-row items-center mx-4 mb-3 p-3 rounded-xl bg-gray-50">
      <View className="w-12 h-12 bg-gray-300 rounded-full" />

      <View className="flex-1 ml-3">
        <Text className="font-heading">Rahul Sharma</Text>
        <View className="flex-row items-center">
          <Ionicons name="star" size={14} color="#FACC15" />
          <Text className="text-xs ml-1">4.9 · 512 jobs</Text>
        </View>
        <Text className="text-xs text-gray-500">ETA: 25 mins</Text>
      </View>

      <TouchableOpacity className="border border-blue-600 px-4 py-1 rounded-full">
        <Text className="text-blue-600 text-xs">Confirm</Text>
      </TouchableOpacity>
    </View>
  );
}
