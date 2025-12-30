import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AuthStack from './AuthStack';
import AppStack from './AppStack';

import SplashScreen from '../screens/Splash/SplashScreen';
import AboutScreen from '../screens/About/About';
import HelpScreen from '../screens/Help/Help';

import { getAuth, onAuthChanged } from '../utils/authStorage';
import { navigationRef } from './navigationService';

const RootStack = createNativeStackNavigator();
import DrawerNavigator from "./AppDrawer";
export default function RootNavigator() {
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  const checkAuth = async () => {
    const { token, user } = await getAuth();
    setLoggedIn(!!(token && user));
    setLoading(false);
  };

  useEffect(() => {
    checkAuth();                 // app open pe
    onAuthChanged(checkAuth);    // login / logout ke baad
  }, []);



  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>

        {/* 🔵 SPLASH */}
        {loading && (
          <RootStack.Screen name="Splash" component={SplashScreen} />
        )}

        {/* 🔐 AUTH / APP FLOW */}
        {!loading && (
          <RootStack.Screen
            name="Main"
            component={loggedIn ? DrawerNavigator : AuthStack}
          />
        )}

        {/* 🌍 COMMON SCREENS (LOGIN HO YA NA HO) */}
        <RootStack.Screen name="About" component={AboutScreen} />
        <RootStack.Screen name="Help" component={HelpScreen} />

      </RootStack.Navigator>
    </NavigationContainer>
  );
}
