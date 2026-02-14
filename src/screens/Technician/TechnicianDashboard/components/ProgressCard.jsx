import { View, Text } from "react-native";

export default function ProgressCard({ completed, total, percent }) {
  return (
    <View className="bg-white rounded-2xl p-4 mt-4 mx-4 shadow-md">

      <View className="flex-row justify-between mb-2">
        <Text className="font-heading text-[14px]">
          Daily Progress
        </Text>

        <Text className="text-green-500 font-heading">
          {percent}%
        </Text>
      </View>

      <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <View
          className="h-2 bg-green-500 rounded-full"
          style={{ width: `${percent}%` }}
        />
      </View>

      <Text className="text-gray-400 text-[11px] mt-2">
        {completed} of {total} completed
      </Text>
    </View>
  );
}
