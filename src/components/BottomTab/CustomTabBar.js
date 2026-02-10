import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import FloatingBookingCarousel from "../BottomTab/FloatingBookingCarousel";

export default function CustomTabBar({ state, navigation }) {
    const insets = useSafeAreaInsets();
    const [enableborderRadius, setenableborderRadius] = useState(true)
    console.log(enableborderRadius ,"enableborderRadius" )

    return (
        <>

            {/* 🔥 FLOATING CAROUSEL */}
            <FloatingBookingCarousel setenableborderRadius={setenableborderRadius} />

            {/* 🔹 TAB BAR */}
            <View
                style={{
                    height: 75 + insets.bottom,
                    paddingBottom: insets.bottom,
                    backgroundColor: "white",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingHorizontal: 12,
                    elevation: 20,
                    borderTopLeftRadius: enableborderRadius ? 24 : 0,
                    borderTopRightRadius: enableborderRadius ? 24 : 0,
                }}
            >
                {state.routes.map((route, index) => {
                    const isFocused = state.index === index;

                    const iconName = {
                        HomeTab: "home-outline",
                        Categories: "grid-outline",
                        Trending: "trending-up-outline",
                        More: "settings-outline",
                    }[route.name];

                    return (
                        <TouchableOpacity
                            key={route.key}
                            onPress={() => navigation.navigate(route.name)}
                            style={{ flex: 1, alignItems: "center" }}
                        >
                            <Icon
                                name={iconName}
                                size={24}
                                color={isFocused ? "#2563EB" : "#9CA3AF"}
                            />
                            <Text
                                style={{
                                    fontSize: 12,
                                    marginTop: 4,
                                    color: isFocused ? "#2563EB" : "#9CA3AF",
                                }}
                            >
                                {route.name.replace("Tab", "")}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </>
    );
}
