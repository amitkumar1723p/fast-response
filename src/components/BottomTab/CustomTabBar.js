    import React from "react";
    import { View, Text, TouchableOpacity } from "react-native";
    import Icon from "react-native-vector-icons/Ionicons";
    import { useSafeAreaInsets } from "react-native-safe-area-context";

    export default function CustomTabBar({ state, navigation }) {
        const insets = useSafeAreaInsets();

        return (
            <View
                style={{
                    height: 75 + insets.bottom,
                    paddingBottom: insets.bottom,
                    backgroundColor: "white",
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingHorizontal: 12,
                    elevation: 10,
                }}
            >
                {state.routes.map((route, index) => {
                    const isFocused = state.index === index;

                    // if (route.name === "Tracking") {
                    //     return (
                    //         <TouchableOpacity
                    //             key={route.key}
                    //             onPress={() => navigation.navigate(route.name)}
                    //             activeOpacity={0.8}
                    //             style={{
                    //                 width: 90,
                    //                 height: 90,
                    //                 backgroundColor: "#fff",
                    //                 borderRadius: 45,
                    //                 alignItems: "center",
                    //                 justifyContent: "center",
                    //                 marginTop: -60,
                    //                 elevation: 12,
                    //             }}
                    //         >
                    //             <Icon
                    //                 name="git-compare-outline"
                    //                 size={28}
                    //                 color={isFocused ? "#2563EB" : "#6B7280"}
                    //             />
                    //             <Text
                    //                 style={{
                    //                     fontSize: 12,
                    //                     marginTop: 4,
                    //                     color: isFocused ? "#2563EB" : "#6B7280",
                    //                 }}
                    //             >
                    //                 Tracking
                    //             </Text>
                    //         </TouchableOpacity>
                    //     );
                    // }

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
                            style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
                            activeOpacity={0.7}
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





        );
    }
