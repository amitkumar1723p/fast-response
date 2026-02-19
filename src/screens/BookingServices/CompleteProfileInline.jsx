import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import validator from "validator";
import { useCompleteProfileMutation } from "../../redux/api/authApi";
import useHandleMutation from "../../hooks/useHandleMutation";
import { saveAuth } from "../../utils/authStorage";

export default function CompleteProfileInline({ onSuccess }) {

  const [completeProfile] = useCompleteProfileMutation();
  const { handleMutation, Loading } = useHandleMutation();

  const [data, setData] = useState({
    firstName: "",
    email: ""
  });

  const [emailError, setEmailError] = useState("");

  // 🔥 REALTIME EMAIL VALIDATION
  const handleEmailChange = (text) => {

    const email = text.trim().toLowerCase();

    setData(prev => ({
      ...prev,
      email
    }));

    if (!email) {
      setEmailError("Email is required");
      return;
    }

    if (!validator.isEmail(email)) {
      setEmailError("Please enter a valid email");
    } else {
      setEmailError("");
    }
  };

  const handleSubmit = async () => {

    // 🚫 API CALL BLOCKED IF ERROR
    if (emailError || !data.email) return;

    let res = await handleMutation({
      apiFunc: completeProfile,
      params: data
    });

    if (res?.isProfileCompleted) {
      await saveAuth({ user: res.user });
      onSuccess?.();
    }
  };

  const isDisabled = Loading || !!emailError || !data.email;

  return (
    <View className="px-4 py-2">

      <Text className="text-sm text-red-500 mb-3">
        Profile completion is required to book a technician.
      </Text>

      {/* FIRST NAME */}
      <TextInput
        placeholder="First Name"
        value={data.firstName}
        onChangeText={(t) => setData({ ...data, firstName: t })}
        className="border p-3 rounded-lg mb-3"
      />

      {/* EMAIL */}
      <TextInput
        placeholder="Email"
        value={data.email}
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={handleEmailChange}
        className={`border p-3 rounded-lg ${emailError ? "border-red-500" : "border-gray-300"}`}
      />

      {/* ERROR BELOW EMAIL */}
      {emailError ? (
        <Text className="text-xs text-red-500 mt-1 mb-2">
          {emailError}
        </Text>
      ) : null}

      {/* BUTTON */}
      <TouchableOpacity
        onPress={handleSubmit}
        disabled={isDisabled}
        className={`p-3 rounded-lg mt-2 ${isDisabled ? "bg-gray-400" : "bg-blue-600"}`}
      >
        {
          Loading
            ? <ActivityIndicator color="#fff" />
            : (
              <Text className="text-white text-center font-medium">
                Complete Profile
              </Text>
            )
        }
      </TouchableOpacity>

    </View>
  );
}
