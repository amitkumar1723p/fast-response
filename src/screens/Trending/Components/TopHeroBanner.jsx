import React from "react";
import { View, Text, Dimensions, Image } from "react-native";
import LinearGradient from "react-native-linear-gradient";

const { width } = Dimensions.get("window");
const isTablet = width >= 768;

const TopHeroBanner = () => {
  return (
    <LinearGradient
      colors={["#2563EB", "#1E40AF"]}
      className="rounded-b-[24px]"
      style={{
        height: isTablet ? 260 : 200,
        paddingHorizontal: 20,
        paddingTop: 20,
      }}
    >
      <View className="flex-row h-full items-center">
        {/* LEFT TEXT */}
        <View className="flex-1 pr-4">
          <Text
            className="text-white font-bold"
            style={{ fontSize: isTablet ? 28 : 20 }}
          >
            All Home Services
          </Text>

          <Text
            className="text-blue-100 mt-2"
            style={{ fontSize: isTablet ? 16 : 13 }}
          >
            Electrical • Plumbing • Carpentry • AC • Cleaning
          </Text>

          <View className="mt-4 bg-white/20 self-start px-4 py-2 rounded-lg">
            <Text className="text-white text-xs font-semibold">
              Trusted professionals
            </Text>
          </View>
        </View>

        {/* RIGHT IMAGE */}
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4",
          }}
          resizeMode="contain"
          style={{
            width: isTablet ? 220 : 140,
            height: "100%",
          }}
        />
      </View>
    </LinearGradient>
  );
};

export default TopHeroBanner;
