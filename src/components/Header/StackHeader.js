import React from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

import { useNavigation } from "@react-navigation/native";
import { setUserLocation } from "../../redux/slices/locationSlice";
import { useSelector } from "react-redux";
import HeaderContent from '../Header/HeaderContent'
export default function StackHeader() {
   
      

    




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
            <HeaderContent />
        </View>
    );
}
