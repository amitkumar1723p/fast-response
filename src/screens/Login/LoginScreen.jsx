


import React from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  Dimensions,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");



import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';




const LoginScreen = ({ navigation }) => {
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <SafeAreaView className="flex-1 px-6 pt-4">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Title */}
          <Text className="text-[24px] leading-[32px] text-black font-heading mb-6">
            Enter your Mobile{"\n"}number
          </Text>

          {/* Phone Input */}
          <View className="flex-row items-center border border-blue-600 rounded-xl px-4 h-[56px] mb-3">
            <FontAwesome6 name="phone" color="#1666E7" size={20} className=" mr-2 font-body" />
            <Text className="text-[16px] text-blue-600 mr-2 font-body">
              +91
            </Text>




            <TextInput
              placeholder="999010XXXX"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
              maxLength={10}
              className="flex-1 text-[16px] text-black font-body"
              returnKeyType="done"
            />
          </View>

          {/* Terms */}
          <Text className="text-[12px] text-gray-500 font-interRegular mb-6">
            By clicking, I accept the{" "}
            <Text className="text-black font-poppinsBold">terms of service</Text> and{" "}
            <Text className="text-black font-poppinsBold">privacy policy</Text>
          </Text>

          {/* Illustration */}
          <View className="items-center flex-1 justify-center  mb-3">
            <Image
              className=""
              source={require("../Login/assets/login-illustration.png")}
              resizeMode="contain"
              style={{
                width: width * 0.7,
                height: width * 0.7,
              }}
            />
          </View>
        </ScrollView>

        {/* Continue Button (Fixed bottom, keyboard safe) */}
        <TouchableOpacity
          onPress={() => navigation.navigate("OtpVerify")}
          className="border border-blue-600 rounded-full py-4 items-center mb-4"
        >
          <Text className="text-blue-600 text-[16px] font-poppinsBold">
            Continue
          </Text>
        </TouchableOpacity>
















      </SafeAreaView>






    </KeyboardAvoidingView>
  );
};





export default LoginScreen;
