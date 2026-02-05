import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainTabs from './MainTabs';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import LocationScreen from '../screens/LocationScreen/LocationScreen';
import StackHeader from "../components/Header/StackHeader";
import { useSelector } from 'react-redux';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import SearchScreen from '../screens/Search/SearchScreen'
import MyBookingsScreen from '../screens/MyBookings/MyBookingsScreen'
import TrackingScreen from '../screens/BookingDetails/TrackingScreen'
import TrackingMapFullScreen from '../screens/BookingDetails/components/TrackingMapFullScreen.jsx'
import BookServiceScreen from '../screens/BookingServices/BookServiceScreen';
import ConfirmBookingScreen from '../screens/BookingServices/ConfirmBookingScreen.jsx';
import AboutUsScreen from '../screens/About/About.jsx';
const Stack = createNativeStackNavigator();

export default function AppStack() {
  const fetchCurrentLocation = useSelector(
    state => state.location.userLocation,
  );

  return (


    <Stack.Navigator
      screenOptions={{
        // headerStyle: {
        //   backgroundColor: "#2563EB",
        //   borderBottomLeftRadius: 16,
        //   borderBottomRightRadius: 16,
        // },
        // headerTitle: () => <StackHeader />,
        // headerTintColor: "#fff",
        // headerShadowVisible: false,
       headerShown: false
      }}
    >


      {!fetchCurrentLocation && (
        <Stack.Screen
          name="location"
          component={LocationScreen}
          options={{ headerBackVisible: false, headerShown: false }}
        />
      )}

      {/* ✅ Bottom Tabs visible */}
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        // options={({ route }) => {
        //   const routeName = getFocusedRouteNameFromRoute(route) ?? 'HomeTab';

        //   const hideHeaderTabs = [ 'HomeTab', 'Categories' ,'More' ,'Tracking'];

        //   return {
        //     headerShown: !hideHeaderTabs.includes(routeName),
        //     headerBackVisible: false,
        //   };
        // }}
      />

      {/* ❌ Bottom Tabs hidden */}
      <Stack.Screen
        name="profile"
        component={ProfileScreen}
        options={{ headerBackVisible: false, headerShown: false }}
      />
      <Stack.Screen
        name="booking"
        component={MyBookingsScreen}
        options={{ headerBackVisible: false, headerShown: false }}
      />

 
      <Stack.Screen
        name="about-screen"
        component={AboutUsScreen}
        options={{ headerBackVisible: false, headerShown: false }}
      />
      <Stack.Screen
        name="booking-details"
        component={TrackingScreen}
       options={{ headerBackVisible: false, headerShown: false }}
      />
      
      <Stack.Screen
        name="tracking-map-full"
        component={TrackingMapFullScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="search-screen"
        component={SearchScreen}
        options={{ headerBackVisible: false }}
      />

      <Stack.Screen
        name="book-now"
        component={BookServiceScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen name="confirm-booking" component={ConfirmBookingScreen} options={{ headerShown: false }} />



    </Stack.Navigator>
  );
}
