



    import React, { memo, useState, useCallback, useEffect } from 'react';
    import {
      View,
      Text,
      TextInput,
      TouchableOpacity,
      ActivityIndicator,
      Alert,
      KeyboardAvoidingView,
      ScrollView,
    } from 'react-native';

    import { useEditProfileMutation } from '../../redux/api/authApi';
    import useHandleMutation from '../../hooks/useHandleMutation';
import { saveAuth } from '../../utils/authStorage';
import {
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import { SafeAreaView } from 'react-native-safe-area-context';
    const EditProfileSheet = ({ user, onSave }) => {
      const [form, setForm] = useState(user);

      // 🔥 RTK mutation
      const [editProfile] = useEditProfileMutation();

      // 🔥 common loader + error handler
      const { handleMutation, Loading } = useHandleMutation();

      // 🔁 sync when user changes
      useEffect(() => {
        setForm(user);
      }, [user]);

      // ✏️ input change handler
      const onChange = useCallback((key, value) => {
        setForm(prev => ({ ...prev, [key]: value }));
      }, []);

      // 💾 SAVE PROFILE
    const handleSave = useCallback(async () => {

      
      if (!form || !user?._id) return;
        
    
      const response = await handleMutation({
        apiFunc: editProfile, // 👈 RTK mutation
        params: {
          userId: user._id,   // 👈 URL param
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

  Alert.alert("Success", "Profile updated successfully");

  onSave?.(); // 👈 bottom sheet close karne ke liye
}

      // if (response?.success) {
      //     console.log(response , "success")
          

      //       saveAuth({ user: response?.user })

      //   // 👇 parent ko updated user bhejna
      //   // onSave({
      //   //   ...user,
      //   //   ...form,
      //   // });
      // }
    }, [form, user, editProfile, handleMutation, onSave]);

      if (!form) return null;

      


 
return (
  <SafeAreaView edges={['top']} style={{ flex: 1 }}>
    <BottomSheetScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-1 px-4">
        {/* HEADER */}
        <Text className="text-lg font-heading text-gray-900 mb-4">
          Edit Profile
        </Text>

        {/* FIRST NAME */}
        <Text className="text-xs text-gray-500 mb-1">First Name</Text>
        <BottomSheetTextInput
          value={form.firstName}
          onChangeText={(v) => onChange('firstName', v)}
          className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
        />

        {/* LAST NAME */}
        <Text className="text-xs text-gray-500 mb-1">Last Name</Text>
        <BottomSheetTextInput
          value={form.lastName}
          onChangeText={(v) => onChange('lastName', v)}
          className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
        />

        {/* EMAIL */}
        <Text className="text-xs text-gray-500 mb-1">Email</Text>
        <BottomSheetTextInput
          value={form.email}
          keyboardType="email-address"
          onChangeText={(v) => onChange('email', v)}
          className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
        />

        {/* LOCATION */}
        <Text className="text-xs text-gray-500 mb-1">Location</Text>
        <BottomSheetTextInput
          value={form.location}
          onChangeText={(v) => onChange('location', v)}
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4 bg-white"
        />

        {/* SAVE BUTTON */}
        <TouchableOpacity
          disabled={Loading}
          onPress={handleSave}
          activeOpacity={0.9}
          className={`py-4 rounded-xl ${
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
    </BottomSheetScrollView>
    </SafeAreaView>
  );
       
    };

    export default memo(EditProfileSheet);


 
