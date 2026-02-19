import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  ScrollView,
  Dimensions,
  ActivityIndicator,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { useDispatch } from "react-redux";
import { setUserLocation } from "../../../redux/slices/locationSlice";

import {
  useLazyAutoCompleteQuery,
  useLazyPlaceDetailsQuery,
} from "../../../redux/api/googlePlacesApi";
import { getCurrentLocation } from "../../../services/locationService";
import { getAddressFromCoords } from "../../../services/geocoding";

/**
 * ManualyFetch
 * - Search input FIXED (never scrolls)
 * - Dropdown LIST scrollable
 * - Keyboard aware (uses real keyboard height)
 * - No magic numbers like 250
 */
export default function ManualyFetch({ onSuccessClose }) {
  const dispatch = useDispatch();

  /* ================= LOCAL STATE ================= */
  const [query, setQuery] = useState("");
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  /* ================= RTK QUERY ================= */
  const [triggerAutoComplete, { data, isFetching }] =
    useLazyAutoCompleteQuery();

  const [triggerPlaceDetails] =
    useLazyPlaceDetailsQuery();

  const suggestions = data?.predictions || [];

  /* ================= SEARCH HANDLER ================= */
  const onSearch = (text) => {
    setQuery(text);

    // 🔹 Avoid API spam
    if (text.length >= 3) {
      triggerAutoComplete(text);
    }
  };

  /* ================= PLACE SELECT ================= */
  const onSelectPlace = async (item) => {
    Keyboard.dismiss();

    const res = await triggerPlaceDetails(item.place_id).unwrap();
    const loc = res.result.geometry.location;

    dispatch(
      setUserLocation({
        latitude: loc.lat,
        longitude: loc.lng,
        address: res.result.formatted_address,
      })
    );

    onSuccessClose?.(); // ✅ close bottom sheet
  };

  /* ================= KEYBOARD HEIGHT ================= */
  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });

    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  /* ================= DROPDOWN HEIGHT =================
     Formula:
     available space = screen height - keyboard height - fixed UI height
     (fixed UI = title + subtitle + search input)
  ==================================================== */
  const SCREEN_HEIGHT = Dimensions.get("window").height;

  const DROPDOWN_MAX_HEIGHT =
    keyboardHeight > 0
      ? Math.max(
          140, // minimum usable list height
          SCREEN_HEIGHT - keyboardHeight - 220
        )
      : SCREEN_HEIGHT * 0.4;

  /* ================= SKELETON ROW ================= */
  const SkeletonRow = () => (
    <View className="px-4 py-3 border-b border-gray-100">
      <View className="h-3 w-[85%] bg-gray-200 rounded mb-2" />
      <View className="h-3 w-[60%] bg-gray-100 rounded" />
    </View>
  );


const [locating, setLocating] = useState(false);



const onUseCurrentLocation = async () => {
  try {
    setLocating(true);
    Keyboard.dismiss();

    const location = await getCurrentLocation();

    if (!location) return;

    const latitude = location.latitude;
    const longitude = location.longitude;

    const addressData = await getAddressFromCoords(
      latitude,
      longitude
    );

    dispatch(
      setUserLocation({
        latitude,
        longitude,
        address: addressData.fullAddress,
      })
    );

    onSuccessClose?.(); // ✅ close bottom sheet
  } catch (e) {
    console.log("Location error:", e);
  } finally {
    setLocating(false);
  }
};

  return (
    <View className="flex-1 px-5 pt-5">
      {/* ================= HEADER (FIXED) ================= */}
      <Text className="text-[22px] font-bold text-blue-700">
        Search location
      </Text>


      <Text className="text-sm text-gray-500 mt-1 mb-4">
        Enter your service location
      </Text>

      {/* ================= SEARCH INPUT (FIXED) ================= */}
     <View className="flex-row items-center bg-white h-12 rounded-xl px-4 border border-gray-200">
  <Ionicons name="search-outline" size={18} color="#9CA3AF" />

  <TextInput
    value={query}
    onChangeText={onSearch}
    placeholder="Search area, city, address"
    placeholderTextColor="#9CA3AF"
    className="ml-3 flex-1 text-gray-800 text-sm"
  />

  {/* 📍 CURRENT LOCATION ICON */}
  <TouchableOpacity
    onPress={onUseCurrentLocation}
    disabled={locating}
    className="ml-2"
  >
    {locating ? (
      <ActivityIndicator size="small" color="#2563EB" />
    ) : (
      <Ionicons
        name="locate-outline"
        size={20}
        color="#2563EB"
      />
    )}
  </TouchableOpacity>
</View>


      {/* ================= DROPDOWN (ONLY THIS SCROLLS) ================= */}
      {(suggestions.length > 0 || isFetching) && (
        <View
          className="mt-2 bg-white rounded-xl border border-gray-200"
          style={{ maxHeight: DROPDOWN_MAX_HEIGHT }}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* 🔹 Loading skeleton */}
            {isFetching &&
              Array.from({ length: 6 }).map((_, i) => (
                <SkeletonRow key={i} />
              ))}a

            {/* 🔹 Suggestions list */}
            {!isFetching &&
              suggestions.map((item) => (
                <TouchableOpacity
                  key={item.place_id}
                  onPress={() => onSelectPlace(item)}
                  className="px-4 py-3 border-b border-gray-100"
                >
                  <Text className="text-sm text-gray-800">
                    {item.description}
                  </Text>
                </TouchableOpacity>
              ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}
