import { View, Text, TextInput, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Entypo from "react-native-vector-icons/Entypo";
import { Keyboard } from "react-native";
 

 

 
export default function ManualyFetch() {
  
  return (
    <View className="px-5 pt-5">
      {/* TITLE */}
      <Text className="text-[22px] font-bold text-blue-700">
        My location
      </Text>
      <Text className="text-sm text-gray-500 mt-1 mb-5">
        Set your service location
      </Text>

      {/* SEARCH */}
      <View className="flex-row items-center bg-white h-12 rounded-xl px-4 shadow-sm mb-6">
        <Ionicons name="search-outline" size={18} color="#9CA3AF" />
        <TextInput
          placeholder="Search or enter address"
          placeholderTextColor="#9CA3AF"
          className="ml-3 flex-1 text-gray-800 text-sm"
        />
      </View>

      {/* LOCATION TYPE */}
      <Text className="text-base font-semibold text-gray-900 mb-3">
        Location Type
      </Text>

      <View className="flex-row justify-between mb-6">
        <LocationType
          icon={<Ionicons name="home-outline" size={22} color="#2563EB" />}
          label="Home"
          active
        />
        <LocationType
          icon={<MaterialIcons name="work-outline" size={22} color="#6B7280" />}
          label="Work"
        />
        <LocationType
          icon={<Entypo name="location-pin" size={22} color="#6B7280" />}
          label="Others"
        />
      </View>

      {/* SAVED LOCATION */}
      <Text className="text-base font-semibold text-gray-900 mb-3">
        Saved Location
      </Text>

      <SavedLocation
        title="Home"
        address="123 Main Street, ..."
        icon={<Ionicons name="home-outline" size={20} color="#22C55E" />}
        active
      />

      <SavedLocation
        title="Work"
        address="123 Main Street, Apt 4B..."
        icon={<MaterialIcons name="work-outline" size={20} color="#FB923C" />}
      />

      <SavedLocation
        title="Others"
        address="123 Main Street, Apt ..."
        icon={<Entypo name="location-pin" size={20} color="#EAB308" />}
      />

      {/* BUTTON */}
      <TouchableOpacity className="mt-6 h-14 rounded-full bg-blue-600 items-center justify-center">
        <Text className="text-white text-base font-semibold">
          Continue to Sign-in
        </Text>
      </TouchableOpacity>
    </View>
  );
}

/* ================= SUB COMPONENTS ================= */

function LocationType({ icon, label, active }) {
  return (
    <View
      className={`flex-1 mx-1 h-[78px] rounded-xl items-center justify-center border
      ${active ? "bg-blue-100 border-blue-500" : "bg-white border-gray-200"}`}
    >
      {icon}
      <Text
        className={`mt-2 text-sm ${
          active ? "text-blue-700 font-semibold" : "text-gray-600"
        }`}
      >
        {label}
      </Text>
    </View>
  );
}

function SavedLocation({ title, address, icon, active }) {
  return (
    <View
      className={`flex-row items-center p-4 rounded-xl mb-3 border
      ${active ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white"}`}
    >
      <View className="w-10 h-10 rounded-lg bg-white items-center justify-center shadow-sm">
        {icon}
      </View>

      <View className="ml-3">
        <Text className="text-sm font-semibold text-gray-900">
          {title}
        </Text>
        <Text className="text-xs text-gray-500 mt-0.5">
          {address}
        </Text>
      </View>
    </View>
  );
}
