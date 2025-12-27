// navigation/AuthStack.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/Login/LoginScreen";
import OtpVerifyScreen from "../screens/Login/OtpVerifyScreen";
import CompleteProfileScreen from "../screens/Login/CompleteProfileScreen";
import OnboardingScreen from "../screens/Onboarding/OnboardingScreen";
const Stack = createNativeStackNavigator();

const AuthStack = () => {

    // Auth Stack me wo screens aati hain jo sirf tab dikhni chahiye jab user login nahi hota, jaise Onboarding, Login, Signup, OTP, Forgot Password, Complete Profile (first time).
    return (

        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="welcome" component={OnboardingScreen} />
            <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
            <Stack.Screen name="login" component={LoginScreen} />
            <Stack.Screen name="OtpVerify" component={OtpVerifyScreen} />

        </Stack.Navigator>
    );
};

export default AuthStack;
