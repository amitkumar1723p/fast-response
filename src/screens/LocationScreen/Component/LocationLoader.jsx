import React from "react";
import { View, Text, StyleSheet, Image, StatusBar } from "react-native";
import LinearGradient from "react-native-linear-gradient";

const LocationLoader = () => {
  return (
    <LinearGradient
      colors={["#A7C8FF", "#EEF5FF", "#FFFFFF"]}
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#A7C8FF" />

      <Image
        source={require("../assets/FetchingLocation.png")}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.text}>Fetching location ...</Text>
    </LinearGradient>
  );
};

export default LocationLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: 220,
    height: 220,
    marginBottom: 28,
  },

  text: {
    fontSize: 20,
    fontWeight: "600",
    color: "#0F172A",
  },
});
