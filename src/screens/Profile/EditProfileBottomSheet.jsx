    // import React, { memo, useState, useCallback, useEffect } from 'react';
    // import {
    //   View,
    //   Text,
    //   TextInput,
    //   TouchableOpacity,
    // } from 'react-native';

    // const EditProfileSheet = ({ user, onSave }) => {
    //   const [form, setForm] = useState(user);

    //   // user change ho to sync
    //   useEffect(() => {
    //     setForm(user);
    //   }, [user]);

    //   const onChange = useCallback((key, value) => {
    //     setForm((prev) => ({ ...prev, [key]: value }));
    //   }, []);

    //   const handleSave = useCallback(() => {

    //        console.log(form ,"from")
    //   console.log("amitkumar")
          
    //     // onSave(form);
    //   }, [form, onSave]);

    //   if (!form) return null;

    //   return (
    //     <View className="flex-1 px-4">
    //       {/* HEADER */}
    //       <Text className="text-lg font-heading text-gray-900 mb-4">
    //         Edit Profile
    //       </Text>

    //       {/* FIRST NAME */}
    //       <Text className="text-xs text-gray-500 mb-1">First Name</Text>
    //       <TextInput
    //         value={form.firstName}
    //         onChangeText={(v) => onChange('firstName', v)}
    //         className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
    //       />

    //       {/* LAST NAME */}
    //       <Text className="text-xs text-gray-500 mb-1">Last Name</Text>
    //       <TextInput
    //         value={form.lastName}
    //         onChangeText={(v) => onChange('lastName', v)}
    //         className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
    //       />

    //       {/* EMAIL */}
    //       <Text className="text-xs text-gray-500 mb-1">Email</Text>
    //       <TextInput
    //         value={form.email}
    //         keyboardType="email-address"
    //         onChangeText={(v) => onChange('email', v)}
    //         className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
    //       />

    //         {/* LAST NAME */}
    //       <Text className="text-xs text-gray-500 mb-1">Last Name</Text>
    //       <TextInput
    //         value={form.location}
    //         onChangeText={(v) => onChange('location', v)}
    //         className="border border-gray-300 rounded-xl px-4 py-3 mb-3 bg-white"
    //       />

    //       {/* SAVE BUTTON */}
    //       <TouchableOpacity
    //         onPress={handleSave}
    //         className="bg-blue-600 py-4 rounded-xl"
    //         activeOpacity={0.9}
    //       >
    //         <Text className="text-white text-center font-heading text-base">
    //           Save Changes
    //         </Text>
    //       </TouchableOpacity>
    //     </View>
    //   );
    // };

    // export default memo(EditProfileSheet);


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

          {/* LOCATION */}
          <Text className="text-xs text-gray-500 mb-1">Location</Text>
          <TextInput
            value={form.location}
            onChangeText={(v) => onChange('location', v)}
            className="border border-gray-300 rounded-xl px-4 py-3 mb-4 bg-white"
          />
    {console.log(Loading ,"Loading")}
          {/* SAVE BUTTON */}
          <TouchableOpacity
            disabled={Loading} // 🔒 disable during API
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
      );
    };

    export default memo(EditProfileSheet);
