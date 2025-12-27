import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialIcons, Entypo } from '@expo/vector-icons';

export default function ManualyFetch() {
  return (
    <View className="flex-1 bg-[#F4F7FB]">
      {/* Header */}
      <View className="h-32 bg-[#9EC5FE] rounded-b-3xl" />

      {/* Content */}
      <View className="-mt-20 px-5">
        <Text className="text-3xl font-bold text-blue-800">
          My location
        </Text>
        <Text className="text-base text-gray-700 mt-1 mb-5">
          Set your service location
        </Text>

        {/* Search */}
        <View className="flex-row items-center bg-white h-12 rounded-xl px-4 shadow mb-6">
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            placeholder="Search or enter address"
            placeholderTextColor="#9CA3AF"
            className="ml-3 flex-1 text-gray-800"
          />
        </View>

        {/* Location Type */}
        <Text className="text-lg font-semibold text-gray-900 mb-3">
          Location Type
        </Text>

        <View className="flex-row justify-between mb-6">
          <LocationType icon="home" label="Home" />
          <LocationType icon="briefcase" label="Work" />
          <LocationType icon="location-pin" label="Others" />
        </View>

        {/* Saved Location */}
        <Text className="text-lg font-semibold text-gray-900 mb-3">
          Saved Location
        </Text>

        <SavedLocation
          title="Home"
          address="123 Main Street, ...."
          bg="bg-green-50"
          icon={<Ionicons name="home" size={22} color="#4CAF50" />}
        />

        <SavedLocation
          title="Work"
          address="123 Main Street, Apt 4B..."
          bg="bg-orange-50"
          icon={<MaterialIcons name="work" size={22} color="#FB923C" />}
        />

        <SavedLocation
          title="Others"
          address="123 Main Street, Apt ...."
          bg="bg-yellow-50"
          icon={<Entypo name="location-pin" size={22} color="#D4B106" />}
        />
      </View>

      {/* Button */}
      <TouchableOpacity className="mx-5 my-6 h-14 rounded-full border-2 border-blue-600 items-center justify-center">
        <Text className="text-blue-600 text-lg font-semibold">
          Continue to Sign-in
        </Text>
      </TouchableOpacity>
    </View>
  );
}
