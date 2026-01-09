import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/Home/HomeScreen';
import LocationScreen from '../screens/LocationScreen/LocationScreen';
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import More from '../screens/More/More';
import Tracking from '../screens/Tracking/Tracking';
import Trending from '../screens/Trending/Trending';
import Categories from '../screens/Categories/Categories';
import AuthStack from './AuthStack';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header/Header'



import {
    navigationRef,
    getCurrentRouteName,
} from './navigationService';

const Stack = createNativeStackNavigator();




export default function RootNavigator() {
    const [currentRoute, setCurrentRoute] = useState(null);

    const footerRoutes = ['home', 'dashboard', 'profile'];
    const showFooter = footerRoutes.includes(currentRoute);

    return (
        <NavigationContainer
            ref={navigationRef}
            onReady={() => {
                setCurrentRoute(getCurrentRouteName());
            }}
            onStateChange={() => {
                setCurrentRoute(getCurrentRouteName());
            }}
        >
            <>
                {showFooter && <Header />}   {/*  // temp code  (change )  */}
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="welcome" component={OnboardingScreen} />
                    <Stack.Screen name="home" component={HomeScreen} />
                    <Stack.Screen name="Auth" component={AuthStack} />


                    {/* // new  */}
                    <Stack.Screen name="Location" component={LocationScreen} />
                    <Stack.Screen name="category" component={Categories} />
                    <Stack.Screen name="tracking" component={Tracking} />
                    <Stack.Screen name="trending" component={Trending} />
                    <Stack.Screen name="more" component={More} />

                    <Stack.Screen name="more" component={More} />
                </Stack.Navigator>

                {showFooter && <Footer />}  {/*  // temp code  (change) */}
            </>
        </NavigationContainer>
    );
}
