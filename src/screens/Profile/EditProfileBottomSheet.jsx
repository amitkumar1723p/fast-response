import React, { memo, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';

const EditProfileSheet = ({ user, onSave }) => {
  const [form, setForm] = useState(user);

  // user change ho to sync
  useEffect(() => {
    setForm(user);
  }, [user]);

  const onChange = useCallback((key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSave = useCallback(() => {

       console.log(form ,"from")
  console.log("amitkumar")
      
    // onSave(form);
  }, [form, onSave]);

  if (!form) return null;

  return (
    <View className="flex-1 px-4">
      {/* HEADER */}
      <Text className="text-lg font-heading text-gray-900 mb-4">
        Edit Profile
      </Text>

      {/* FIRST NAME */}
      <Text className="text-xs text-gray-500 mb-1">First Name</Text>
      <TextInput
        value={form.firstName}
        onChangeText={(v) => onChange('firstName', v)}
        className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
      />

      {/* LAST NAME */}
      <Text className="text-xs text-gray-500 mb-1">Last Name</Text>
      <TextInput
        value={form.lastName}
        onChangeText={(v) => onChange('lastName', v)}
        className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
      />

      {/* EMAIL */}
      <Text className="text-xs text-gray-500 mb-1">Email</Text>
      <TextInput
        value={form.email}
        keyboardType="email-address"
        onChangeText={(v) => onChange('email', v)}
        className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
      />

        {/* LAST NAME */}
      <Text className="text-xs text-gray-500 mb-1">Last Name</Text>
      <TextInput
        value={form.location}
        onChangeText={(v) => onChange('location', v)}
        className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
      />

      {/* SAVE BUTTON */}
      <TouchableOpacity
        onPress={handleSave}
        className="bg-blue-600 py-4 rounded-xl"
        activeOpacity={0.9}
      >
        <Text className="text-white text-center font-heading text-base">
          Save Changes
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default memo(EditProfileSheet);
