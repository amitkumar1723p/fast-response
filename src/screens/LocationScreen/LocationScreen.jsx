import { StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import LocationLoader from "./Component/LocationLoader";
import ChooseLocation from "./Component/ChooseLocation";

const LocationScreen = () => {
  const [showLoader, setShowLoader] = useState(true);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setShowLoader(false);
  //   }, 2500);

  //   return () => clearTimeout(timer);
  // }, []);

  return (
    // <ChooseLocation />
    // <LocationLoader />
    <ChooseLocation />
    // <View style={styles.container}>
    //   {showLoader ? <LocationLoader /> : <ChooseLocation />}
    // </View>
  );
};

export default LocationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
