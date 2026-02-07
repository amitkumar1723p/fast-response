import React, { memo, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { useEditProfileMutation } from '../../redux/api/authApi';
import useHandleMutation from '../../hooks/useHandleMutation';
import { saveAuth } from '../../utils/authStorage';
import validator from 'validator';

const EditProfileSheet = ({ user, onSave }) => {
  const [form, setForm] = useState(user);
  const [emailError, setEmailError] = useState('');

  const [editProfile] = useEditProfileMutation();
  const { handleMutation, Loading } = useHandleMutation();

  /* 🔁 sync user */
  useEffect(() => {
    setForm(user);
  }, [user]);

  /* ✏️ input change */
  const onChange = useCallback((key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  }, []);

  /* 📧 email validation */
  const handleEmailChange = (text) => {
    const email = text.trim().toLowerCase();
    onChange('email', email);

    if (!email) {
      setEmailError('Email is required');
    } else if (!validator.isEmail(email)) {
      setEmailError('Invalid email');
    } else {
      setEmailError('');
    }
  };

  /* 💾 SAVE */
  const handleSave = useCallback(async () => {
    if (!form || !user?._id) return;

    if (emailError) {
      Alert.alert('Invalid Email', emailError);
      return;
    }

    const response = await handleMutation({
      apiFunc: editProfile,
      params: {
        userId: user._id,
        userData: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          location: form.location,
        },
      },
      label: 'edit-profile',
    });

    if (response?.success && response?.user) {
      await saveAuth({ user: response.user });
      Alert.alert('Success', 'Profile updated successfully');
      onSave?.();
    }
  }, [form, user, emailError, editProfile, handleMutation, onSave]);

  if (!form) return null;

  return (
    <View className="flex-1 px-4">
      {/* HEADER */}
      <Text className="text-lg font-heading text-gray-900 mb-4">
        Edit Profile
      </Text>

      {/* FIRST NAME */}
      <Text className="text-xs text-gray-500 mb-1">First Name</Text>
      <SheetInput
        value={form.firstName}
        placeholder="First name"
        onChangeText={(v) => onChange('firstName', v)}
      />

      {/* LAST NAME */}
      <Text className="text-xs text-gray-500 mb-1 mt-3">Last Name</Text>
      <SheetInput
        value={form.lastName}
        placeholder="Last name"
        onChangeText={(v) => onChange('lastName', v)}
      />

      {/* EMAIL */}
      <Text className="text-xs text-gray-500 mb-1 mt-3">Email</Text>
      <SheetInput
        value={form.email}
        placeholder="Email"
        keyboardType="email-address"
        onChangeText={handleEmailChange}
        error={emailError}
      />

      {/* LOCATION */}
      <Text className="text-xs text-gray-500 mb-1 mt-3">Location</Text>
      <SheetInput
        value={form.location}
        placeholder="Location"
        onChangeText={(v) => onChange('location', v)}
      />

      {/* SAVE BUTTON */}
      <TouchableOpacity
        disabled={Loading}
        onPress={handleSave}
        activeOpacity={0.9}
        className={`mt-6 py-4 rounded-xl ${
          Loading ? 'bg-blue-300' : 'bg-blue-600'
        }`}
      >
        {Loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white text-center font-heading text-base">
            Save Changes
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};



const SheetInput = ({
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  error,
}) => {
  return (
    <>
      <View
        className={`border rounded-xl px-4 h-[48px] justify-center bg-white ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      >
        <TextInput
          value={value}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          keyboardType={keyboardType}
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={onChangeText}
          className="text-[15px] text-black font-body py-0"
          style={{ paddingVertical: 0 }}
        />
      </View>

      {error ? (
        <Text className="text-red-500 text-[11px] mt-1">{error}</Text>
      ) : null}
    </>
  );
};
export default memo(EditProfileSheet);