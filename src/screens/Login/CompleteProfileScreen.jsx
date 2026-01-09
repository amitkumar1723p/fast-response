import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useCompleteProfileMutation } from '../../redux/api/authApi';
import useHandleMutation from '../../hooks/useHandleMutation';
import CompleteProfile from '../Login/assets/complete-profile.svg';
import DarkbgButton from '../../components/Buttons/DarkbgButtom';
import { navigate } from '../../navigation/navigationService';
import { useSelector } from 'react-redux';

import mmkvStorage from "../../utils/mmkvstorage";
import { saveAuth } from "../../utils/authStorage";
const { width } = Dimensions.get("window");

const CompleteProfileScreen = ({}) => {
  const [completeProfile] = useCompleteProfileMutation();
  const handleMutation = useHandleMutation();
  const [userData, setUserData] = useState({});

  const isCreateProfileLoading = useSelector(
    state => state?.alert?.loadingMap?.isCreateProfileLoading,
  );
  return (
    <ScrollView
      className="flex-1 bg-white px-6"
      showsVerticalScrollIndicator={false}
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
        onChange={text => setUserData({ ...userData, firstName: text })}
      />

      <Input
        label="LAST NAME"
        placeholder="Parker"
        value={userData?.lastName}
        onChange={text => setUserData({ ...userData, lastName: text })}
      />

      <Input
        label="EMAIL ID"
        placeholder="samantha@mail.com"
        value={userData?.email}
        onChange={text => setUserData({ ...userData, email: text })}
      />

      <Input
        label="PASSWORD"
        placeholder="* * * *"
        secure
        value={userData?.password}
        onChange={text => setUserData({ ...userData, password: text })}
      />

      <Input
        label="ADDRESS"
        placeholder="pyramid uebun, sec-70A, gurgaon"
        value={userData?.address}
        onChange={text => setUserData({ ...userData, location: text })}
      />

      <DarkbgButton
        disabled={isCreateProfileLoading}
        loading={isCreateProfileLoading}
        title="Create Account"
        onPress={async () => {
            navigate('more')
        //   let res = await handleMutation({
        //     apiFunc: completeProfile,
        //     params: userData,
        //     label: 'isCreateProfileLoading',
        //   });

        //   if (res?.isProfileCompleted) {
        //     console.log('storedata in user ');
        //     mmkvStorage.setItem('user', res.user);

        //     navigate('home');
        //   }
        }}
        className="mb-4"
      />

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
                onChange={(text) =>
                    setUserData({ ...userData, email: text })
                }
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





            <DarkbgButton
                disabled={isCreateProfileLoading}
                loading={isCreateProfileLoading}
                title="Create Account"
                onPress={
                    async () => {


                        let res = await handleMutation({
                            apiFunc: completeProfile,
                            params: userData,
                            label: "isCreateProfileLoading",
                        });

                        if (res?.isProfileCompleted) {
                            saveAuth({ user: res.user })

                        }







                    }}

                className="mb-4"
            />
            {/* Footer */}

        </ScrollView>
    );
};

export default CompleteProfileScreen;

const Input = ({ label, placeholder, secure, value, onChange }) => {
  return (
    <View className="mb-4">
      <Text className="text-[12px] text-gray-500 mb-1 font-body">{label}</Text>

      <View className="border border-gray-300 rounded-lg px-4 h-[52px] justify-center">
        <TextInput
          value={value}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secure}
          onChangeText={onChange}
          className="text-[15px] text-black font-body"
        />
      </View>
    </View>
  );
};
