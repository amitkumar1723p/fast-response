import React, { useState, useRef, useEffect } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  BackHandler,
  Alert,
  StatusBar,
} from "react-native";

import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";
import { navigate } from "../../navigation/navigationService";

import Onboarding1 from "../Onboarding/component/Onboarding1";
import Onboarding2 from "../Onboarding/component/Onboarding2";
import Onboarding3 from "../Onboarding/component/Onboarding3";
import { ScrollView } from "react-native-gesture-handler";

const { width } = Dimensions.get("window");

const OnboardingScreen = () => {
  const [page, setPage] = useState(0);
  const scrollRef = useRef(null);
  const [isActiveBtn, setIsActiveBtn] = useState(true);

  const onFinish = () => {
    setIsActiveBtn(false);
    navigate("login");
  };

  const handleScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const currentPage = Math.round(offsetX / width);
    setPage(currentPage);
  };

  const onNext = () => {
    setIsActiveBtn(true);
    if (page < 2) {
      const nextPage = page + 1;
      scrollRef.current?.scrollTo({ x: nextPage * width, animated: true });
      setPage(nextPage);
    }
  };

  useEffect(() => {
    const backAction = () => {
      if (page > 0) {
        const prevPage = page - 1;
        scrollRef.current?.scrollTo({ x: prevPage * width, animated: true });
        setPage(prevPage);
        return true;
      } else {
        Alert.alert("Hold on!", "Do you want to exit the app?", [
          { text: "Cancel", style: "cancel" },
          { text: "YES", onPress: () => BackHandler.exitApp() },
        ]);
        return true;
      }
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );
    return () => backHandler.remove();
  }, [page]);

  return (
    <SafeAreaProvider>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <LinearGradient
        colors={["#98BFFF", "#FFFFFF"]}
        locations={[0, 0.7]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={{ flex: 1 }}>
          {/* ✅ ONLY HORIZONTAL SCROLL */}
          <View style={{ flex: 1 }}>
            <ScrollView
              ref={scrollRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={handleScroll}
              scrollEventThrottle={16}
            >
              <View style={styles.page}>
                <Onboarding1
                  onNext={onNext}
                  onFinish={onFinish}
                  isActiveBtn={isActiveBtn}
                />
              </View>

              <View style={styles.page}>
                <Onboarding2
                  onNext={onNext}
                  onFinish={onFinish}
                  isActiveBtn={isActiveBtn}
                />
              </View>

              <View style={styles.page}>
                <Onboarding3
                  onFinish={onFinish}
                  isActiveBtn={isActiveBtn}
                />
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  page: {
    width,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
});
