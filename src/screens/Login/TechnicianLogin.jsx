import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    StatusBar,
    Platform,
    ScrollView,
    KeyboardAvoidingView,
    TouchableOpacity,
    Keyboard,
    Alert,
} from "react-native";
import validator from "validator";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome6 from "react-native-vector-icons/FontAwesome6";
import Ionicons from "react-native-vector-icons/Ionicons";

import OutlineButton from "../../components/Buttons/OutlineButton";
import useHandleMutation from "../../hooks/useHandleMutation";
import { navigate } from "../../navigation/navigationService";
import { useTechnicianLoginMutation } from "../../redux/api/authApi";

import LoginILLustration from '../Login/assets/login-illustration.svg'
import { useKeyboardVisible } from "../../hooks/useKeyboard";
import { saveAuth } from "../../utils/authStorage";
import { storeToken } from "../../utils/keychainStorage";

const TechnicianLoginScreen = () => {
    const [emailError, setEmailError] = useState("");
    const [TechnisanData, setTechnisanData] = useState({})
    const [secure, setSecure] = useState(true);

    const isKeyboardVisible = useKeyboardVisible();

    const [technicianLogin] = useTechnicianLoginMutation();
    const { handleMutation, Loading } = useHandleMutation();

    // const handleLogin = async () => {


    //     navigate("Main", {
    //         screen: "technician-dashboard",
    //     });





    // };

    const handleEmailChange = (text) => {
        const email = text.toLowerCase().trim();

        setTechnisanData(prev => ({
            ...prev,
            email: email
        }))

        if (!email) {
            setEmailError("Email is required");
        } else if (!validator.isEmail(email)) {
            setEmailError("Invalid email");
        } else {
            setEmailError("");
        }
    };
    const handleLogin = async () => {

        if (Loading) return;

        if (!TechnisanData?.email) {
            return Alert.alert("Email is required");
        }

        if (emailError) {
            return Alert.alert(emailError);
        }

        if (!TechnisanData?.password) {
            return Alert.alert("Password is required");
        }

        const res = await handleMutation({
            apiFunc: technicianLogin,
            params: { ...TechnisanData },
        });
        if (!res) return;
        if (res.token && res.user) {
            storeToken(res?.token);
            saveAuth({ user: res.user });
            Keyboard.dismiss();
        }



    };





    return (
        <SafeAreaView className="flex-1 bg-white px-6 pt-4">
            <StatusBar backgroundColor="transparent" barStyle="dark-content" />

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : isKeyboardVisible ? "height" : ""}
                keyboardVerticalOffset={5}
            >
                

                <ScrollView
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1 }}
                >

                    {/* Title */}
                    <Text className="text-[24px] leading-[32px] text-black font-heading mb-6">
                        Technician{"\n"}Login
                    </Text>

                    {/* EMAIL INPUT */}
                    {/* EMAIL FIELD WRAPPER */}
                    <View className="mb-3">

                        {/* INPUT BOX */}
                        <View className="flex-row items-center border border-blue-600 rounded-xl px-4 h-[56px]">
                            <FontAwesome6 name="envelope" color="#1666E7" size={18} />

                            <TextInput
                                placeholder="Enter Email"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={TechnisanData?.email}
                                onChangeText={handleEmailChange}
                                className="flex-1 text-[16px] text-black font-body ml-2"
                                  onSubmitEditing={handleLogin}
                            />
                        </View>

                        {/* ERROR TEXT */}
                        {emailError ? (
                            <Text className="text-red-500 text-[12px] mt-1 ml-1">
                                {emailError}
                            </Text>
                        ) : null}

                    </View>


                    {/* PASSWORD INPUT */}
                    <View className="flex-row items-center border border-blue-600 rounded-xl px-4 h-[56px] mb-3">
                        <FontAwesome6 name="lock" color="#1666E7" size={18} />

                        <TextInput
                        onSubmitEditing={handleLogin}
                            placeholder="Enter Password"
                            placeholderTextColor="#9CA3AF"
                            secureTextEntry={secure}
                            value={TechnisanData?.password}
                            onChangeText={(text) =>
                                setTechnisanData(prev => ({
                                    ...prev,
                                    password: text
                                }))
                            }
                            className="flex-1 text-[16px] text-black font-body ml-2"
                        />

                        <TouchableOpacity onPress={() => setSecure(!secure)}>
                            <Ionicons
                                name={secure ? "eye-off" : "eye"}
                                size={20}
                                color="#1666E7"
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Illustration */}
                    <View className="items-center justify-center flex-1 ">
                        <LoginILLustration width={"100%"} height={'100%'} />
                    </View>

                </ScrollView>

                {/* LOGIN BUTTON */}
                <View className="pb-2">
                    <OutlineButton
                        disabled={!TechnisanData?.email || !TechnisanData?.password || Loading || emailError?true:false}
                        loading={Loading}
                        title="Login"
                        onPress={handleLogin}
                    />
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default TechnicianLoginScreen;
