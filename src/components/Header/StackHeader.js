// import React from "react";
// import { View, Text, TouchableOpacity, Alert } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// import { useNavigation } from "@react-navigation/native";
// import { setUserLocation } from "../../redux/slices/locationSlice";
// import { useSelector } from "react-redux";

// export default function StackHeader() {
//     const fetchCurrentLocation = useSelector(state => state.location.userLocation);
//     const navigation = useNavigation();


//     console.log(fetchCurrentLocation, "fetchCurrentLocation")




//     return (
//         <View
//             style={{
//                 flexDirection: "row",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 paddingHorizontal: 24,
//                 flex: 1,
//             }}
//         >
//             {/* LEFT : LOCATION */}
//             <View style={{ flexDirection: "row", flex: 1 }}>
//                 <Icon name="location-outline" size={22} color="white" />

//                 {/* <View style={{ marginLeft: 8 }}>
//                     <Text
//                         style={{
//                             color: "white",
//                             fontSize: 15,
//                             fontWeight: "700",
//                         }}
//                     >
//                         Plot no. 96
//                     </Text>
//                     <Text
//                         style={{
//                             color: "#BFDBFE",
//                             fontSize: 13,
//                             marginTop: 2,
//                         }}
//                     >
//                         Najafgarh, New Delhi-43
//                     </Text>
//                 </View> */}


//                 {/* <View style={{ marginLeft: 8 }}>
//                     <Text
//                         style={{
//                             color: "white",
//                             fontSize: 15,
//                             fontWeight: "700",
//                         }}
//                         numberOfLines={1}
//                     >
//                         {fetchCurrentLocation?.address
//                             ? fetchCurrentLocation.address.split(",")[0] // short title
//                             : "Select location"}
//                     </Text>

//                     <Text
//                         style={{
//                             color: "#BFDBFE",
//                             fontSize: 13,
//                             marginTop: 2,
//                         }}
//                         numberOfLines={1}
//                     >
//                         {fetchCurrentLocation?.address
//                             ? fetchCurrentLocation.address
//                             : "Location not selected"}
//                     </Text>
//                 </View> */}<View style={{ marginLeft: 8 }}>
//                     <Text style={{ color: "white", fontSize: 15, fontWeight: "700" }}>
//                         {fetchCurrentLocation?.address?.plot || fetchCurrentLocation?.address?.street || "Select location"}
//                     </Text>

//                     <Text style={{ color: "#BFDBFE", fontSize: 13, marginTop: 2 }}>
//                         {fetchCurrentLocation?.address?.locality}, {fetchCurrentLocation?.address?.city} - {fetchCurrentLocation?.address?.pincode}
//                     </Text>
//                 </View>

//             </View>

//             {/* RIGHT : ICONS */}
//             <View style={{ flexDirection: "row" }}>
//                 <TouchableOpacity style={{ marginRight: 16 }}>
//                     <Icon
//                         name="notifications-outline"
//                         size={22}
//                         color="white"
//                     />
//                 </TouchableOpacity>

//                 <TouchableOpacity onPress={() => {

//                     navigation.toggleDrawer()
//                 }}>
//                     <Icon
//                         name="person-circle-outline"
//                         size={28}
//                         color="white"
//                     />
//                 </TouchableOpacity>
//             </View>
//         </View>
//     );
// }
