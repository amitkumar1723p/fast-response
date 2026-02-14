import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  Dimensions,
  StatusBar,
  Platform,
  ScrollView,
  Keyboard,
  Alert,
  KeyboardAvoidingView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import FontAwesome6 from "react-native-vector-icons/FontAwesome6";

import OutlineButton from "../../components/Buttons/OutlineButton";
import useHandleMutation from "../../hooks/useHandleMutation";
import { useSendOtpMutation } from "../../redux/api/authApi";
import { navigate } from "../../navigation/navigationService";

import LoginILLustration from '../Login/assets/login-illustration.svg'
import { useKeyboardVisible } from "../../hooks/useKeyboard";


const LoginScreen = () => {

  const [phone, setPhone] = useState("");

  const [sendOtp] = useSendOtpMutation();
  const { handleMutation, Loading } = useHandleMutation();

  const insets = useSafeAreaInsets();
  console.log(phone, "phone")

  const handleContinue = async () => {
    if (Loading) return;
    if (!phone || phone.length !== 10) {
      return Alert.alert("Enter Mobile Number")
    }


    const res = await handleMutation({
      apiFunc: sendOtp,
      params: { phone },
    });

    if (res?.success) {
      Keyboard.dismiss();
      navigate("OtpVerify", { phone, otp: res?.otp });
    }







  }
  /* ================= KEYBOARD HEIGHT LISTENER ================= */

  // {console.log(isKeyboardVisible ,"isKeyboardVisible")}

  const isKeyboardVisible = useKeyboardVisible()
  console.log(isKeyboardVisible, "isKeyboardVisible")


  // const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // useEffect(() => {
  //   const show = Keyboard.addListener("keyboardDidShow", () =>
  //     setKeyboardVisible(true)
  //   );
  //   const hide = Keyboard.addListener("keyboardDidHide", () =>
  //     setKeyboardVisible(false)
  //   );

  //   return () => {
  //     show.remove();
  //     hide.remove();
  //   };
  // }, []);


  return (
    <SafeAreaView className="flex-1 bg-white px-6 pt-4 border" >
      <StatusBar backgroundColor="transparent" barStyle="dark-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : isKeyboardVisible ? 'height' : ""}
        keyboardVerticalOffset={5}   // ✅ yaha

      >
        {/* ================= SCROLLABLE CONTENT ================= */}
        <ScrollView

          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,

          }}
        >
          {/* Title */}
          <Text className="text-[24px] leading-[32px] text-black font-heading mb-6">
            Enter your Mobile{"\n"}number
          </Text>

          {/* Phone Input */}
          <View className="flex-row items-center border border-blue-600 rounded-xl px-4 h-[56px] mb-3">
            <FontAwesome6 name="phone" color="#1666E7" size={20} />
            <Text className="text-[16px] text-blue-600 mx-2 font-body">
              +91
            </Text>

            <TextInput
              placeholder="999010XXXX"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
              maxLength={10}
              onChangeText={setPhone}
              className="flex-1 text-[16px] text-black font-body"
              returnKeyType="done"
              onSubmitEditing={handleContinue}

            />
          </View>

           <TouchableOpacity  onPress={()=>{
            navigate('technician-login')
           }}> <Text>Technisian Login</Text></TouchableOpacity>   {/*{  Technisian Login Pannel  } */}

          {/* Terms */}
          <Text className="text-[12px] text-gray-500 mb-6">
            By clicking, I accept the{" "}
            <Text className="text-black font-bold">terms of service</Text> and{" "}
            <Text className="text-black font-bold">privacy policy</Text>
          </Text>

          {/* Illustration */}
          <View className="items-center justify-center flex-1 ">
            <LoginILLustration width={"100%"} height={'100%'} />
          </View>
        </ScrollView>

        {/* ================= FIXED BOTTOM BUTTON ================= */}
        <View
          className="pb-2"

        >
          <OutlineButton
            disabled={!phone || phone.length !== 10 || Loading}
            loading={Loading}
            title="Continue"
            onPress={handleContinue}
          />
        </View>


      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
