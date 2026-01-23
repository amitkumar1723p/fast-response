import { View, Text, ScrollView, StyleSheet, Dimensions, BackHandler, Alert, StatusBar } from "react-native";
import React, { useState, useRef, useEffect } from "react";

import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";
import { navigate } from "../../navigation/navigationService";
import Onboarding1 from '../Onboarding/component/Onboarding1'
import Onboarding2 from '../Onboarding/component/Onboarding2'
import Onboarding3 from '../Onboarding/component/Onboarding3'
const { width } = Dimensions.get("window");

const OnboardingScreen = () => {
  const [page, setPage] = useState(0);
  const scrollRef = useRef(null); // 👈 Horizontal ScrollView ka ref
  const [isActiveBtn, setisActiveBtn] = useState(true)

  // Navigate to login when finish
  const onFinish = () => {
    setisActiveBtn(false)
    navigate("login");
    // navigate("Auth", {
    //   screen: "login",
    // });
  };

  // Jab horizontal scroll hoga → page index calculate karke set kar dena
  const handleScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const currentPage = Math.round(offsetX / width);
    setPage(currentPage);
  };

  // 👇 Next button press -> programmatically scroll karega
  const onNext = () => {
    setisActiveBtn(true)
    if (page < 2) {
      const nextPage = page + 1;
      scrollRef.current?.scrollTo({ x: nextPage * width, animated: true });
      setPage(nextPage);
    }
  };


    useEffect(() => {
      const backAction = () => {
        if (page > 0) {
          // Agar page > 0 hai → previous page pe jao
          const prevPage = page - 1;
          scrollRef.current?.scrollTo({ x: prevPage * width, animated: true });
          setPage(prevPage);
          return true; // back action ko override kiya
        }


        else {
          // First page → app exit confirm
          Alert.alert("Hold on!", "Do you want to exit the app?", [
            {
              text: "Cancel",
              onPress: () => null,
              style: "cancel",
            },
            { text: "YES", onPress: () => BackHandler.exitApp() },
          ]);
          return true;
        }
      };

      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );

      return () => backHandler.remove(); // cleanup
    }, [page]);

// useEffect(() => {
//   const backAction = () => {
//     if (page > 0) {
//       const prevPage = page - 1;
//       scrollRef.current?.scrollTo({ x: prevPage * width, animated: true });
//       setPage(prevPage);
//       return true;
//     }
//     return false; // 👈 global handler handle karega exit
//   };

//   const sub = BackHandler.addEventListener("hardwareBackPress", backAction);
//   return () => sub.remove();
// }, []);


  return (
    <SafeAreaProvider>

      {/* STATUS BAR CONFIG */}
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <LinearGradient
        colors={["#98BFFF", "#FFFFFF"]}
        locations={[0, 0.7]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={{ flex: 1 }}>
          {/* OUTER ScrollView → vertical scroll enable karega */}
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
          >

            {/* <Text style={[styles.skip]} // safe area ke niche 10 px

              onPress={onFinish}>Skip</Text> */}

            {/* INNER ScrollView → horizontal swipe pages */}
            <ScrollView
              ref={scrollRef}   // 👈 ref attach kiya
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={handleScroll}
              scrollEventThrottle={16}
            >
              {/* Page 1 */}
              <View style={styles.page}>





                <Onboarding1 onNext={onNext} onFinish={onFinish} isActiveBtn={isActiveBtn} />
              </View>

              {/* Page 2 */}
              <View style={styles.page}>
                <Onboarding2 onNext={onNext} onFinish={onFinish} isActiveBtn={isActiveBtn} />
              </View>

              {/* Page 3 */}
              <View style={styles.page}>
                <Onboarding3 onFinish={onFinish} isActiveBtn={isActiveBtn} />
              </View>
            </ScrollView>

          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  page: {
    width: width,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },

  // skip: {

  //   fontSize: 16,
  //   color: "#007BFF",
  //   fontWeight: "600",
  //   alignSelf: 'flex-end',
  //   marginRight: 10,
  //   marginTop: 10,


  // },
});
