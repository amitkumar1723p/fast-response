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
import { useSaveFcmTokenMutation } from '../redux/api/notificationApi';
import getFcmToken from '../services/fcm';
import useGlobalBackHandler from '..//useGlobalBackHandler'
import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';
export default function RootNavigator() {
  // useGlobalBackHandler(); // ✅ ADD THIS LINE
  const [saveFcmToken] = useSaveFcmTokenMutation();
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userRole, setuserRole] = useState("")

  const checkAuth = async () => {
    const { token, user } = await getAuth();
    setLoggedIn(!!(token && user));
    setuserRole(user?.role)
    setLoading(false);
  };

  useEffect(() => {
    checkAuth();                 // app open pe
    onAuthChanged(checkAuth);    // login / logout ke baad
  }, []);




  // Notfication FireBase 




  useEffect(() => {
    (async () => {
      const token = await getFcmToken();

      if (token) {
        try {
          const response = await saveFcmToken({ fcmToken: token }).unwrap();
        } catch (error) {
          console.log('❌ FCM API ERROR:', error);
        }
      }
    })();
  }, []);


  // 🔹 Token refresh listener
  useEffect(() => {


    const unsubscribe = messaging().onTokenRefresh(async newToken => {
      saveFcmToken({ fcmToken: newToken });
    });

    return unsubscribe;
  }, []);






  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>

        {/* 🔵 SPLASH */}
        {loading && (
          <RootStack.Screen name="Splash" component={SplashScreen} />
        )}

        {/*  AUTH / APP FLOW */}
        {!loading && (

          <RootStack.Screen name="Main">
            {() =>
              loggedIn
               ? (
                <DrawerNavigator
                  role={userRole}
                />
              ) : (
                <AuthStack />
              )
            }
          </RootStack.Screen>
        )}
        {/* {true && (
          <RootStack.Screen
            name="Main"
            component={true ? DrawerNavigator : AuthStack}
          />
        )} */}

        {/* 🌍 COMMON SCREENS (LOGIN HO YA NA HO) */}
        <RootStack.Screen name="About" component={AboutScreen} />
        <RootStack.Screen name="Help" component={HelpScreen} />

      </RootStack.Navigator>
    </NavigationContainer>
  );
}
