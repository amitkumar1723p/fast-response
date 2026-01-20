import { View, Text, Image } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function ServiceCard() {
  return (
    <View className="flex-row bg-white rounded-xl border border-gray-100 p-3 mt-4">
      <Image
        source={{ uri: "https://via.placeholder.com/60" }}
        className="w-14 h-14 rounded-lg"
      />

      <View className="flex-1 ml-3">
        <Text className="font-heading">Electrician – Fan Repair</Text>
        <Text className="text-xs text-gray-500">
          30–45 mins · Most booked
        </Text>
      </View>

      <View className="items-end">
        <Text className="font-heading">₹299</Text>
        <View className="flex-row items-center">
          <Ionicons name="star" size={14} color="#FACC15" />
          <Text className="text-xs ml-1">4.8</Text>
        </View>
      </View>
    </View>
  );
}
