import React from "react";
import { View, TextInput, Pressable } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { navigate } from "../../../navigation/navigationService";

const TopSearchBar = () => {
  return (
    <View style={{ paddingHorizontal: 16 }} className="border w-full">
      <Pressable
        onPress={() => navigate("search-screen")}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#FFFFFF",
          borderRadius: 14,
          paddingHorizontal: 16,
          height: 48,

          // 🔥 Highlight
          borderWidth: 1,
          borderColor: "#E5E7EB", // subtle gray

          // 🔥 Soft shadow
          elevation: 3,
          shadowColor: "#000",
          shadowOpacity: 0.06,
          shadowRadius: 4,
          shadowOffset: { width: 0, height: 2 },
        }}
      >
        <Icon name="search-outline" size={20} color="#9CA3AF" />

        <TextInput
          editable={false}
          placeholder="Search for 'AC repair'"
          placeholderTextColor="#9CA3AF"
          style={{ marginLeft: 12, flex: 1, fontSize: 14 }}
        />
      </Pressable>
    </View>
  );
};

export default TopSearchBar;
