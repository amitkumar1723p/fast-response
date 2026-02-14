import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import LoginScreen from '../screens/Login/LoginScreen';
import OtpVerifyScreen from '../screens/Login/OtpVerifyScreen';
import CompleteProfileScreen from '../screens/Login/CompleteProfileScreen';
import TechnicianLogin from '../screens/Login/TechnicianLogin.jsx';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator
      initialRouteName="welcome"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      
      <Stack.Screen name="welcome" component={OnboardingScreen} />
      <Stack.Screen name="login" component={LoginScreen} />
      <Stack.Screen name="OtpVerify" component={OtpVerifyScreen} />
      <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
   <Stack.Screen name="technician-login" component={TechnicianLogin} />
      
    </Stack.Navigator>
  );
}
