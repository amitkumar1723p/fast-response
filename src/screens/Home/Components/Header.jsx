import React from "react";
import { View, Platform } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import HeaderContent from "../../../components/Header/HeaderContent";
import TopSearchBar from "./TopSearchBar";

const HEADER_HEIGHT = 100;        // 🔒 FIXED CONTENT HEIGHT
const SEARCH_OVERLAP = 10;

const Header = () => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: "relative",
        paddingBottom: SEARCH_OVERLAP, // 🔥 reserve space
      }}
    >
      {/* 🔵 HEADER */}
      <View
        style={{
          height: HEADER_HEIGHT + insets.top, // 🔥 SAME VISUAL HEIGHT EVERY PHONE
          backgroundColor: "#2563EB",
          paddingTop: insets.top + (Platform.OS === "android" ? 10 : 0),
          paddingHorizontal: 16,
          borderBottomLeftRadius: 16,
          borderBottomRightRadius: 16,
          overflow: "hidden",
        }}
      >
        <HeaderContent />
      </View>

      {/* 🔍 SEARCH BAR */}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: -SEARCH_OVERLAP,
          zIndex: 10,
          elevation: 10,
        }}
      >
        <TopSearchBar />
      </View>
    </View>
  );
};

export default Header;
