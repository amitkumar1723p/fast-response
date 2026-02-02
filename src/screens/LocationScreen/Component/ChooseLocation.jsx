  import { navigate, replace } from "../../../navigation/navigationService";
  import React, { useRef, useState } from "react";
  import {
    View,
    Text,
    StyleSheet,
    Image,
    StatusBar,
    TouchableOpacity,
    ActivityIndicator,
    ScrollView,
  } from "react-native";
  import LinearGradient from "react-native-linear-gradient";
  import { getCurrentLocation } from "../../../services/locationService";
  import { getAddressFromCoords } from "../../../services/geocoding";
  import { useDispatch } from "react-redux";
  import { setUserLocation } from "../../../redux/slices/locationSlice";
import CustomBottomSheet from "../../BookingServices/components/bottomSheet/CustomBottomSheet";
import ManualyFetch from "./ManualyFetch";



  const ChooseLocation = () => {
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

      const sheetRef = useRef
      
      (null);
      const [sheetVisible, setSheetVisible] = useState(false);
    const goHome = () => {
      replace("MainTabs");
    };

    const fetchLocation = async () => {
      try { 
        setLoading(true);
  
        // 📍 Get current coordinates
        const location = await getCurrentLocation();
    
        const latitude = location?.latitude?.toFixed(6);
        const longitude = location?.longitude?.toFixed(6);


        if (!location) {
          setLoading(false);
          goHome();
          return
        }

        // 🏠 Get address
        const addressData = await getAddressFromCoords(latitude, longitude);

        dispatch(
          setUserLocation({
            latitude,
            longitude,
            address: addressData.fullAddress,
          })
        );

        goHome();
      } catch (error) {
        console.log(error, "error")
        goHome(); // safety fallback
      } finally {
        setLoading(false);
      }
    };

    return (

       <> 

          <LinearGradient
        colors={["#A7C8FF", "#EEF5FF", "#FFFFFF"]}
        style={{ flex: 1 }}
      >
        <StatusBar barStyle="dark-content" backgroundColor="#A7C8FF" />

        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* SKIP */}
          <TouchableOpacity onPress={goHome} style={styles.skipBtn}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          <Image
            source={require("../assets/LocationSelector.png")}
            style={styles.image}
            resizeMode="contain"
          />

          <Text style={styles.title}>Choose Your Service Location</Text>

          <Text style={styles.subtitle}>
            Verified technicians near you—track in real time and book now for fast,
            reliable service.
          </Text>

          <View style={styles.buttonWrapper}>
            {/* PRIMARY */}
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

            {/* SECONDARY */}
            <TouchableOpacity
              style={styles.secondaryButton}
              activeOpacity={0.85}
              disabled={loading}
               onPress={() => {
          setSheetVisible(true)
        }}
            >
              <Text style={styles.secondaryText} >My location manually</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
      

   <CustomBottomSheet
  sheetBg="bg-[#F4F7FB]"
  ref={sheetRef}
  showHeader={false}
  heightPercent={0.65}
  visible={sheetVisible}
  onClose={() => setSheetVisible(false)}
>
  {({ sheetHeight }) => (
    <ManualyFetch
      sheetHeight={sheetHeight}
      onClose={() => setSheetVisible(false)}
    />
  )}
</CustomBottomSheet>

       </>
   
    );
  };

  export default ChooseLocation;
  const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      alignItems: "center",
      paddingHorizontal: 24,
      paddingBottom: 40,
    },

    skipBtn: {
      alignSelf: "flex-end",
      marginTop: 45,
    },

    skipText: {
      color: "#2F6FFF",
      fontSize: 14,
      fontWeight: "600",
    },

    image: {
      width: "100%",
      height: 260,
      marginTop: 60,
      marginBottom: 40,
    },

    title: {
      fontSize: 18,
      fontWeight: "500",
      marginBottom: 8,
    },

    subtitle: {
      fontSize: 14,
      color: "#475467",
      textAlign: "center",
      lineHeight: 18,
      marginBottom: 100,
      maxWidth: "98%",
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
