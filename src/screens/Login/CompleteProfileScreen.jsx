import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Dimensions,
  StatusBar,
  KeyboardAvoidingView,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useCompleteProfileMutation } from "../../redux/api/authApi";
import useHandleMutation from "../../hooks/useHandleMutation";
import CompleteProfile from "../Login/assets/complete-profile.svg";
import DarkbgButton from "../../components/Buttons/DarkbgButtom";
import { saveAuth } from "../../utils/authStorage";

import validator from "validator";
import { useKeyboardVisible } from "../../hooks/useKeyboard";
import { useDispatch } from "react-redux";
import { pushAlert } from "../../redux/slices/alertSlice";
const { width } = Dimensions.get("window");

const CompleteProfileScreen = () => {
  const [emailError, setEmailError] = useState("");
  const [completeProfile] = useCompleteProfileMutation();
  const { handleMutation, Loading } = useHandleMutation();
  const [userData, setUserData] = useState({});
  const dispatch = useDispatch()

  const isKeyboardVisible = useKeyboardVisible()
  const insets = useSafeAreaInsets();


  const handleEmailChange = (text) => {
    const email = text.trim().toLowerCase();

    setUserData(prev => ({
      ...prev,
      email,
    }));

    if (!email) {
      setEmailError("");
      return;
    }

    if (!validator.isEmail(email)) {
      setEmailError("Invalid email");
    } else {
      setEmailError("");
    }
  };

  return (

    <>
      <SafeAreaView className="flex-1 bg-white px-6">
        <StatusBar backgroundColor="transparent" barStyle="dark-content" />



        <KeyboardAvoidingView
          keyboardVerticalOffset={5}
          style={{ flex: 1 }}


          behavior={Platform.OS === "ios" ? "padding" : isKeyboardVisible ? "height" : ""}  >





          {/* ================= SCROLLABLE FORM ================= */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              flexGrow: 1,
              // 🔥 space for fixed button
            }}
          >
            {/* Top Space */}
            <View className="h-6" />

            <View className="items-center mb-6">
              <CompleteProfile width={width * 0.8} height={width * 0.55} />
            </View>

            {/* Title */}
            <Text className="text-[24px] leading-[32px] text-black font-heading mb-6">
              Sign Up
            </Text>

            {/* Input Fields */}
            <Input
              label="FIRST NAME"
              placeholder="Samantha"
              value={userData?.firstName}
              onChange={(text) =>
                setUserData({ ...userData, firstName: text })
              }
            />

            <Input
              label="LAST NAME"
              placeholder="Parker"
              value={userData?.lastName}
              onChange={(text) =>
                setUserData({ ...userData, lastName: text })
              }
            />

            <Input
              label="EMAIL ID"
              placeholder="samantha@mail.com"
              value={userData?.email}
              keyboardType="email-address"
              autoCapitalize="none"
              error={emailError}
              onChange={handleEmailChange}

            />

            <Input
              label="PASSWORD"
              placeholder="* * * *"
              secure
              value={userData?.password}
              onChange={(text) =>
                setUserData({ ...userData, password: text })
              }
            />

            <Input
              label="ADDRESS"
              placeholder="pyramid uebun, sec-70A, gurgaon"
              value={userData?.address}
              onChange={(text) =>
                setUserData({ ...userData, location: text })
              }
            />
          </ScrollView>

          {/* ================= FIXED BOTTOM BUTTON ================= */}
          {/* ================= FIXED BOTTOM BUTTON ================= */}
          <View className="pb-4">

            {/* SKIP */}

            <Pressable
              onPress={() => {
                console.log("SKIP CLICKED 🔥");
                saveAuth({ user: { isProfileCompleted: false } })
              }}
              className="items-center mb-3 py-2"
            >
              {({ pressed }) => (
                <>
                  <Text
                    className={`text-[15px] font-medium ${pressed ? "text-blue-700" : "text-blue-500"
                      }`}
                  >
                    Skip for now
                  </Text>

                  <Text className="text-[11px] text-gray-400 mt-0.5">
                    You can complete this later
                  </Text>
                </>
              )}
            </Pressable>



            {/* CREATE ACCOUNT */}
            <DarkbgButton
              disabled={Loading}
              loading={Loading}
              title="Create Account"
              onPress={async () => {
                if (emailError) {
                  return dispatch(pushAlert({
                    id: Date.now().toString(),
                    type: 'error',
                    message: emailError,
                  }))
                }

                let res = await handleMutation({
                  apiFunc: completeProfile,
                  params: userData,
                });

                if (res?.isProfileCompleted) {
                  saveAuth({ user: res.user });
                }
              }}
            />
          </View>

        </KeyboardAvoidingView>
      </SafeAreaView>

    </>



  );
};

export default CompleteProfileScreen;

/* ================= INPUT COMPONENT (UNCHANGED) ================= */

const Input = ({
  label,
  placeholder,
  secure,
  value,
  onChange,
  keyboardType = "default",
  autoCapitalize = "sentences",
  error,
}) => {
  return (
    <View className="mb-4">
      <Text className="text-[12px] text-gray-500 mb-1 font-body">
        {label}
      </Text>

      <View
        className={`border rounded-lg px-4 h-[52px] justify-center ${error ? "border-red-500" : "border-gray-300"
          }`}
      >
        <TextInput
          value={value}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          onChangeText={onChange}
          className="text-[15px] text-black font-body"
        />
      </View>

      {error && (
        <Text className="text-red-500 text-[11px] mt-1">{error}</Text>
      )}
    </View>
  );
};

