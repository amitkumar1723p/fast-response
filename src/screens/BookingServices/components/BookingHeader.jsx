import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function BookingHeader({ title, step  ,onPress}) {
  return (
    <View className="flex-row items-center px-4 py-3 border-b border-gray-200" >
      <TouchableOpacity className="mr-3" onPress={onPress}>
        <Ionicons name="arrow-back" size={22} color="#000" />
      </TouchableOpacity>

      <View>
        <Text className="font-heading text-lg">{title}</Text>
        <Text className="text-xs text-gray-500">{step}</Text>
      </View>
    </View>
  );


  
}


 