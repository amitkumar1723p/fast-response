import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  Dimensions,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import OutlineButton from "../../components/Buttons/OutlineButton";
import { navigate } from "../../navigation/navigationService";
import useHandleMutation from "../../hooks/useHandleMutation";
import { useVerifyOtpMutation } from "../../redux/api/authApi";
import { storeToken } from "../../utils/keychainStorage";
import { saveAuth } from "../../utils/authStorage";

import OtpILLustration from '../Login/assets/otp-illustration.svg'
import { useKeyboardVisible } from "../../hooks/useKeyboard";
const { width } = Dimensions.get("window");

const OtpVerifyScreen = ({ route }) => {
  const OTP_LENGTH = 6;
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const inputs = useRef([]);

  const { phone, otp: FakeOtp } = route.params;

  const [verifyOtp] = useVerifyOtpMutation();
  const { handleMutation, Loading } = useHandleMutation();


  const insets = useSafeAreaInsets();

  // 🔹 Handle typing + paste
  const handleChange = (text, index) => {
    // allow digits only
    if (!/^\d*$/.test(text)) return;

    const newOtp = [...otp];

    // 🔥 BACKSPACE CASE (Android friendly)
    if (text === "") {
      newOtp[index] = "";
      setOtp(newOtp);

      if (index > 0) {
        inputs.current[index - 1]?.focus();
      }
      return;
    }

    // 🔥 PASTE CASE
    if (text.length > 1) {
      const digits = text.slice(0, OTP_LENGTH).split("");

      digits.forEach((digit, i) => {
        if (index + i < OTP_LENGTH) {
          newOtp[index + i] = digit;
        }
      });

      setOtp(newOtp);
      const nextIndex = Math.min(index + digits.length, OTP_LENGTH - 1);
      inputs.current[nextIndex]?.focus();
      return;
    }

    // 🔹 NORMAL TYPE
    newOtp[index] = text;
    setOtp(newOtp);

    if (index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  // 🔹 Handle BACKSPACE
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace") {
      if (otp[index] === "" && index > 0) {
        inputs.current[index - 1]?.focus();
      }
    }
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  const submitOtp = async () => {
    if (!phone || otp.join("").length !== OTP_LENGTH) return;

    let res = await handleMutation({
      apiFunc: verifyOtp,
      params: { phone, otp: otp.join("") },
    });

    if (!res) return;

    storeToken(res?.token);
   

    if (res?.isProfileCompleted === false) {
      navigate("CompleteProfile");
    } else {
      saveAuth({ user: res.user });
    }
  };

  useEffect(() => {
    if (isOtpComplete) {
      submitOtp(); // 🔥 AUTO LOGINb
    }
  }, [isOtpComplete]);

  //   fill otp for testing purpose  --start
  useEffect(() => {
    if (FakeOtp && FakeOtp.length === OTP_LENGTH) {
      const digits = FakeOtp.split("");
      setOtp(digits);

      setTimeout(() => {
        inputs.current[OTP_LENGTH - 1]?.focus();
      }, 100);
    }
  }, [FakeOtp]);
  //   fill otp for testing purpose  --end



  const isKeyboardVisible = useKeyboardVisible()



  return (
    <>

      <SafeAreaView className="flex-1 bg-white px-6 pt-4">
        <StatusBar backgroundColor="transparent" barStyle="dark-content" />


        <KeyboardAvoidingView
          keyboardVerticalOffset={5}
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : isKeyboardVisible ? "height" : ""}  >






          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              // 🔥 space for fixed button
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Title */}
            <Text className="text-[24px] leading-[32px] text-black font-heading mb-2">
              Enter the OTP sent
            </Text>

            <Text className="text-[14px] text-gray-500 font-body mb-6">
              to 989898XXXX
            </Text>

            {/* OTP Boxes */}
            <View className="flex-row justify-between mb-4">
              {otp.map((value, index) => (
                <TextInput
                  onSubmitEditing={submitOtp}
                  key={index}
                  ref={(ref) => (inputs.current[index] = ref)}
                  value={value}
                  onChangeText={(text) => handleChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={OTP_LENGTH} // 🔥 IMPORTANT for paste
                  className="w-12 h-13 border border-gray-400 rounded-lg text-center text-[18px] text-black font-heading"
                />
              ))}
            </View>

            {/* Terms */}
            <Text className="text-[12px] text-gray-500 font-interRegular mb-6">
              By clicking, I accept the{" "}
              <Text className="text-black font-body">terms of service</Text> and{" "}
              <Text className="text-black font-body">privacy policy</Text>
            </Text>


            <View className="items-center flex-1 justify-center mb-4">

              <OtpILLustration width={"100%"} height={'100%'} />

            </View>
            {/* Illustration */}

          </ScrollView>


          <View className="pb-2">
            <OutlineButton
              disabled={
                !phone ||
                phone.length !== 10 ||
                !isOtpComplete ||
                Loading
              }
              loading={Loading}
              title="Continue"
              onPress={submitOtp}


            />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default OtpVerifyScreen;
