 


import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderContent from "../../../components/Header/HeaderContent"
const Header = () => {
  return (
    <SafeAreaView
      style={{
        backgroundColor: "#2563EB", // blue-600
        paddingHorizontal: 16,
        paddingBottom: 15,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
      }}
    >
      <View style={{ marginTop: 10 }}>
        <HeaderContent />
      </View>
    </SafeAreaView>
  );
};

export default Header;
