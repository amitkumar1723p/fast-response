import React from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

import { useNavigation } from "@react-navigation/native";

export default function StackHeader() {
    const navigation = useNavigation();
    return (
        <View
            style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingHorizontal: 24,
                flex: 1,
            }}
        >
            {/* LEFT : LOCATION */}
            <View style={{ flexDirection: "row", flex: 1 }}>
                <Icon name="location-outline" size={22} color="white" />

                <View style={{ marginLeft: 8 }}>
                    <Text
                        style={{
                            color: "white",
                            fontSize: 15,
                            fontWeight: "700",
                        }}
                    >
                        Plot no. 96
                    </Text>
                    <Text
                        style={{
                            color: "#BFDBFE",
                            fontSize: 13,
                            marginTop: 2,
                        }}
                    >
                        Najafgarh, New Delhi-43
                    </Text>
                </View>
            </View>

            {/* RIGHT : ICONS */}
            <View style={{ flexDirection: "row" }}>
                <TouchableOpacity style={{ marginRight: 16 }}>
                    <Icon
                        name="notifications-outline"
                        size={22}
                        color="white"
                    />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => {

                    console.log("amit")
                    navigation.toggleDrawer()
                }}>
                    <Icon
                        name="person-circle-outline"
                        size={28}
                        color="white"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}
