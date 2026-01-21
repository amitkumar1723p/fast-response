import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
 


export default function ShowTechnision({ onPress ,loadingTechs }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      className="mx-4 mb-3 p-4 rounded-xl bg-blue-50 border border-blue-200"
    >
      <View className="flex-row items-center justify-between">
        {/* Left Info */}
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 bg-blue-200 rounded-full items-center justify-center">
            <Ionicons name="people-outline" size={22} color="#2563EB" />
          </View>

          <View className="ml-3 flex-1">
            <Text className="font-heading text-sm text-gray-900">
              View all professionals
            </Text>
            <Text className="text-xs text-gray-500 mt-1">
              Compare ratings, ETA & jobs before choosing
            </Text>
          </View>
        </View>

        {/* Right Arrow */}
        <Ionicons name="chevron-forward" size={20} color="#2563EB" />
      </View>
    </TouchableOpacity>
  );
}
