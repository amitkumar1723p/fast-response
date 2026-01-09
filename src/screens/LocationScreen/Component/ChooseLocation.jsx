import { navigate, replace } from "../../../navigation/navigationService";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { getCurrentLocation } from "../../../services/locationService";
import { getAddressFromCoords } from "../../../services/geocoding";
import { useDispatch } from "react-redux";
import { setUserLocation } from "../../../redux/slices/locationSlice";

const ChooseLocation = () => {

  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const fetchLocation = async () => {
    try {
      setLoading(true);

      // 📍 Get current coordinates
      const location = await getCurrentLocation();
      const latitude = location.latitude.toFixed(6);
      const longitude = location.longitude.toFixed(6);

      // 🏠 Get address from coords
      const addressData = await getAddressFromCoords(latitude, longitude);


      dispatch(
        setUserLocation({
          latitude,
          longitude,
          address: addressData.fullAddress,
        })
      );


      replace('MainTabs')


    } catch (error) {
      console.log("Location error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#A7C8FF", "#EEF5FF", "#FFFFFF"]}
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#A7C8FF" />

      <Image
        source={require("../assets/LocationSelector.png")}
        style={styles.image}
        resizeMode="contain"
        className="top-[92px] max-w-[327px] object-cover"
      />

      <Text className="mt-[57px] text-[18px] font-[500]">
        Choose Your Service Location
      </Text>

      <Text className="mt-[8px] text-[#475467] text-[14px] font-[500] text-center leading-[130%] mb-[109px] max-w-[98%] mx-auto">
        Verified technicians near you—track in real time and book now for fast,
        reliable service.
      </Text>

      <View style={styles.buttonWrapper}>
        {/* PRIMARY BUTTON */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={fetchLocation}
          disabled={loading}
        >
          <LinearGradient
            colors={["#4F8DFF", "#2F6FFF"]}
            style={[styles.primaryButton, loading && { opacity: 0.7 }]}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryText}>Current Location</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* SECONDARY BUTTON */}
        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.85}
          disabled={loading}
          onPress={() => navigation.navigate("ManualLocation")}
        >
          <Text style={styles.secondaryText}>My location manually</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default ChooseLocation;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 24,
  },

  image: {
    width: "100%",
    height: 260,
    marginTop: 80,
    marginBottom: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 60,
  },

  buttonWrapper: {
    width: "100%",
    gap: 16,
  },

  primaryButton: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  secondaryButton: {
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: "#2F6FFF",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },

  secondaryText: {
    color: "#2F6FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
