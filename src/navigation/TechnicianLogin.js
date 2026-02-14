import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TechnicianDashboard from '../screens/Technician/TechnicianDashboard/TechnicianDashboard';
 import TechnicianTrackingScreen from '../screens/Technician/TechnicianTrackingScreen';
 
const Stack = createNativeStackNavigator();

export default function TechnicianStack() {
  return (
    <Stack.Navigator
      initialRouteName="technician-dashboard"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="technician-dashboard" component={TechnicianDashboard } />
      <Stack.Screen name="technician-tracking" component={TechnicianTrackingScreen} />
    
   
   
      
    </Stack.Navigator>
  );
}
