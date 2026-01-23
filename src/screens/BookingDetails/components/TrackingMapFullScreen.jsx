import React from "react";
import { View, TouchableOpacity, Text, StatusBar } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useRoute } from "@react-navigation/native";

import NativeTrackingMap from "../components/NativeTrackingMap"; 
import { useGetTrackingQuery } from "../../../redux/api/Booking";

export default function TrackingMapFullScreen({ navigation }) {
  const route = useRoute();
  const { workId } = route.params;

  // ✅ Safe area insets (status bar + bottom gesture area fix)
  const insets = useSafeAreaInsets();
const [liveTechnician, setLiveTechnician] = React.useState(null);
  const { data, isLoading } = useGetTrackingQuery(workId, {
    skip: !workId,
    pollingInterval: 15000,
  });

  const technician = data?.technician?.coordinates || null;
  const client = data?.client?.coordinates || null;
  const polyline = data?.polyline || "";


  React.useEffect(() => {
  if (technician) {
    setLiveTechnician(technician);
  }
}, [technician]);


  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#2563EB" />
      <SafeAreaView className="flex-1 bg-black">

        {/* ✅ Top Header (Safe area padding fixed) */}
        <View
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            zIndex: 50,
            paddingTop: insets.top + 8, // ✅ status bar ke neeche
            paddingHorizontal: 16,
          }}
        >
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="bg-white/90 rounded-full px-3 py-2 flex-row items-center gap-2"
            >
              <Ionicons name="chevron-back" size={18} color="#111827" />
              <Text className="text-gray-900 font-semibold">Back</Text>
            </TouchableOpacity>

            <View className="bg-white/90 rounded-full px-4 py-2">
              <Text className="text-gray-900 font-semibold">Live Tracking</Text>
            </View>
          </View>
        </View>

        {/* ✅ Full Screen Map */}
        <View className="flex-1">
          {!isLoading && (
            <NativeTrackingMap
              technician={technician}
              client={client}
              polyline={polyline}
              height={"100%"}
            />
          )}
        </View>

        {/* ✅ Bottom Info (Safe area bottom fixed) */}
        <View
          style={{
            
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            paddingHorizontal: 16,
            paddingBottom: insets.bottom + 12, // ✅ gesture bar / bottom cut fix
          }}
        >
          <View className="bg-white rounded-2xl p-4">
            <Text className="text-gray-900 font-semibold text-base">
              ETA: {data?.eta || "--"}
            </Text>
            <Text className="text-gray-500">
              Distance: {data?.distance || "--"}
            </Text>
          </View>
        </View>

      </SafeAreaView>
    </>
  );
}
