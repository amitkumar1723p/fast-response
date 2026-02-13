import { View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { navigate } from "../../navigation/navigationService";

const HeaderContent = () => {
  const navigation = useNavigation();
  const fetchCurrentLocation = useSelector(
    state => state.location.userLocation
  );



  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* LEFT : LOCATION */}
      <View style={{ flexDirection: "row", flex: 1, alignItems: "flex-start" }} >

        <Icon
          name="location-outline"
          size={22}
          color="white"
          style={{ marginTop:2 }} // 👈 yahi magic hai
        />

        <View style={{ marginLeft: 8, flex: 1 }}>
          <Text
            style={{ color: "white", fontSize: 15, fontWeight: "700" }}
            numberOfLines={1}
          >
            {fetchCurrentLocation?.address
              ? fetchCurrentLocation.address.split(",")[0]
              : "Select location"}
          </Text>

          <Text
            style={{ color: "#BFDBFE", fontSize: 13, marginTop: 2 }}
            numberOfLines={1}
          >
            {fetchCurrentLocation?.address || "Location not selected"}
          </Text>
        </View>

      </View>

      {/* RIGHT : ICONS */}
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TouchableOpacity style={{ marginRight: 16 }}>
          <Icon name="notifications-outline" size={22} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          // onPress={() => navigation.toggleDrawer()}

          onPress={() => {
            navigation.navigate("profile")
          }}
        >
          <Icon name="person-circle-outline" size={28} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HeaderContent;
