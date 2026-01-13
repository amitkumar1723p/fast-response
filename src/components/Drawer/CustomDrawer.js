import { useNavigation } from "@react-navigation/native";
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { removeAuth } from "../../utils/authStorage";

export default function CustomDrawer(props) {

    const { navigation } = props; // 👈 THIS IS IMPORTANT
    // const navigation = useNavigation();
    return (
        <View style={{ flex: 1, paddingTop: 60, backgroundColor: "#fff" }}>

            {/* Profile */}
            <DrawerItem
                icon="person-outline"
                label="Profile"
                onPress={() => {
                    navigation.navigate("AppStack", {
                        screen: "profile",
                    });
                    navigation.closeDrawer();
                }}
            />

            {/* About */}
            <DrawerItem
                icon="information-circle-outline"
                label="Location"
                onPress={() => {
                    navigation.navigate("AppStack", {
                        screen: "location",
                    });
                    navigation.closeDrawer();
                }}
            />


            <DrawerItem
                icon="information-circle-outline"
                label="About"
                onPress={() => navigation.navigate("about")}
            />




            {/* Divider */}
            <View style={{ height: 1, backgroundColor: "#E5E7EB", marginVertical: 12 }} />

            {/* Logout */}
            <DrawerItem
                icon="log-out-outline"
                label="Logout"
                color="#DC2626"
                onPress={() => {
                   removeAuth()
                   navigation()
                   
                }}
            />
        </View>
    );
}

function DrawerItem({ icon, label, onPress, color = "#111827" }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 14,
                paddingHorizontal: 20,
            }}
        >
            <Icon name={icon} size={22} color={color} />
            <Text style={{ marginLeft: 16, fontSize: 16, color }}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}
