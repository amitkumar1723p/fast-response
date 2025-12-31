import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
// import { getCurrentLocation } from "../../../utils/fetchlocation";

// const handleChoose = async () => {
//   try {
//     const location = await getCurrentLocation();

//     console.log("LAT 👉", location.coords.latitude);
//     console.log("LNG 👉", location.coords.longitude);

//     // 👉 API call / Redux / Navigation yahan karo
//   } catch (error) {
//     console.log("Location Error:", error.message);
//   }
// };

const ChooseLocation = () => {
  const navigate = useNavigation('')

  const handleChoose = () => {

  }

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


      <Text className="mt-[57px] text-[18px] font-[500]">Choose Your Service Location</Text>

      <Text className="mt-[8px] text-[#475467] text-[14px] font-[500] text-center leading-[130%] mb-[109px] max-w-[98%] mx-auto">
        Verified technicians near you—track in real time and book now for fast,
        reliable service.
      </Text>


      <View style={styles.buttonWrapper}>
        <TouchableOpacity activeOpacity={0.85} onPress={() => {

        }}>
          <LinearGradient
            colors={["#4F8DFF", "#2F6FFF"]}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryText} onPress={() => {
              console.log("handleamit")

              handleChoose()
            }}>Current Location</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.85} onPress={handleChoose} className="cursor-pointer">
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
