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
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import FontAwesome6 from "react-native-vector-icons/FontAwesome6";

import OutlineButton from "../../components/Buttons/OutlineButton";
import useHandleMutation from "../../hooks/useHandleMutation";
import { useSendOtpMutation } from "../../redux/api/authApi";
import { navigate } from "../../navigation/navigationService";
import { useKeyboard } from "../../hooks/useKeyboard";
import LoginILLustration from '../Login/assets/login-illustration.svg'
const { width  ,height} = Dimensions.get("window");

const LoginScreen = () => {
  const [phone, setPhone] = useState("");
 const { keyboardHeight, isKeyboardVisible } = useKeyboard();

  const [sendOtp] = useSendOtpMutation();
  const { handleMutation, Loading } = useHandleMutation();

  const insets = useSafeAreaInsets();


   const  handleContinue = async ()=> {
     if (Loading) return; 
  if(!phone || phone.length !== 10  ) {
 return  Alert.alert("Enter Mobile Number")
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
   

  return (
    <SafeAreaView className="flex-1 bg-white px-6 pt-4">
      <StatusBar backgroundColor="transparent" barStyle="dark-content" />

      {/* ================= SCROLLABLE CONTENT ================= */}
      <ScrollView
      keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          // backgroundColor:'red',
        flexGrow: 1,
          // ✅ button ke liye fixed space
          // paddingBottom:
          //   keyboardHeight +  // 🔥 keyboard space
          //   insets.bottom +   // 🔥 safe area
          //   120,              // 🔥 space for button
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

        {/* Terms */}
        <Text className="text-[12px] text-gray-500 mb-6">
          By clicking, I accept the{" "}
          <Text className="text-black font-bold">terms of service</Text> and{" "}
          <Text className="text-black font-bold">privacy policy</Text>
        </Text>

        {/* Illustration */}
        <View className="items-center justify-center flex-1">
 
 
          <LoginILLustration width={"100%"} height={'100%'} />
     

        
          {/* <Image
            source={require("../Login/assets/login-illustration.png")}
            resizeMode="contain"
            style={{
              width: width * 0.7,
              height: width * 0.7,
            }}
          /> */}
        </View>
      </ScrollView>

      {/* ================= FIXED BOTTOM BUTTON ================= */}
      <View
        style={{
          paddingBottom:
           isKeyboardVisible
              ? keyboardHeight +10 // 🔥 lift button above keyboard
              : 10 ,
        }}
      >
        <OutlineButton
          disabled={!phone || phone.length !== 10 || Loading}
          loading={Loading}
          title="Continue"
          onPress={handleContinue}
        />
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
