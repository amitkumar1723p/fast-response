import React from "react";
import { View, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderContent from "../../../components/Header/HeaderContent";
import TopSearchBar from "./TopSearchBar";

const HEADER_HEIGHT = 100; // 🔥 SAME FOR ALL PHONES

const Header = () => {
  return (
    <View className="relative">
      {/* 🔵 BLUE HEADER */}
      <SafeAreaView
        edges={["top"]}
        style={{
          backgroundColor: "#2563EB", borderBottomLeftRadius: 16,
          borderBottomRightRadius: 16,
        }}
      >
        <View
          style={{
            height: HEADER_HEIGHT,
            paddingHorizontal: 16,
            paddingTop: Platform.OS === "android" ? 10 : 0,
            borderBottomLeftRadius: 16,
            borderBottomRightRadius: 16,
            overflow: "hidden", // 🔥 IMPORTANT
          }}
        >
          <HeaderContent />
        </View>
      </SafeAreaView>

      {/* 🔍 SEARCH BAR (OVERLAP) */}
      <View style={{   position:'absolute' ,bottom:-24 ,zIndex:1}} className="w-full">
        <TopSearchBar />
      </View>
    </View>
  );
};

export default Header;
