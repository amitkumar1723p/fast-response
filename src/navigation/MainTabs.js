

// navigation/MainTabs.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/Home/HomeScreen";
import Categories from "../screens/Categories/Categories";
import Tracking from "../screens/Tracking/Tracking.jsx";
import Trending from "../screens/Trending/Trending";
import More from "../screens/More/More";

import CustomTabBar from "../components/BottomTab/CustomTabBar";
import ProfileScreen from "../screens/Profile/ProfileScreen.jsx";
import TrackingMapFullScreen from "../screens/BookingDetails/components/TrackingMapFullScreen.jsx";
 //TrackingMapFullScreen
const Tab = createBottomTabNavigator();

export default function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={{ headerShown: false }}
            tabBar={(props) => <CustomTabBar {...props} />}
        >
            <Tab.Screen name="HomeTab" component={HomeScreen}   />
            <Tab.Screen name="Categories" component={Categories}   />
            <Tab.Screen name="Tracking" component={Tracking} />
            <Tab.Screen name="Trending" component={Trending} />
            <Tab.Screen name="More" component={ProfileScreen}  />
        </Tab.Navigator>
    );
}
