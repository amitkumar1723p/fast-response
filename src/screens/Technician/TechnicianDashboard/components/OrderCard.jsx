import { View, Text, TouchableOpacity, Alert } from "react-native";
import { navigate } from "../../../../navigation/navigationService";

export default function OrderCard({ item }) {
  return (
    <View className="bg-white mx-4 mt-4 p-4 rounded-2xl shadow-md">

      <View className="flex-row justify-between items-center">
        <Text className="font-heading text-[15px]">
          {item.service}
        </Text>

        <View className="bg-green-100 px-3 py-1 rounded-full">
          <Text className="text-green-600 text-[10px] font-heading">
            {item.status}
          </Text>
        </View>
      </View>

      <Text className="text-gray-400 text-[11px] mt-2">
        Due Date
      </Text>

      <Text className="font-body text-[12px]">
        {item.dueTime}
      </Text>

      <Text className="text-gray-400 text-[11px] mt-2">
        Address
      </Text>

      <Text className="font-body text-[12px]">
        {item.address}
      </Text>

      <View className="flex-row justify-between mt-4 items-center">
        <Text className="text-gray-400 text-[11px]">
          Assigned by {item.assignedBy}
        </Text>

        <TouchableOpacity  className="bg-indigo-600 px-4 py-2 rounded-lg" onPress={()=>{
         Alert.alert("el")
        
        navigate('technician-tracking')
        }}>
          <Text className="text-white text-[12px] font-heading">
            Track Work →
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}
