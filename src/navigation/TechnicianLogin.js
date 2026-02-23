import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TechnicianDashboard from '../screens/Technician/TechnicianDashboard/TechnicianDashboard';
import TechnicianTrackingScreen from '../screens/Technician/TechnicianTrackingScreen';
import { useSelector } from 'react-redux';

const Stack = createNativeStackNavigator();

export default function TechnicianStack() {

  const runningJob = useSelector(
    state => state?.runningJob?.runningJob
  );

  const initialRoute = runningJob
    ? "technician-tracking"
    : "technician-dashboard";

  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="technician-dashboard"
        component={TechnicianDashboard}
      />

      <Stack.Screen
        name="technician-tracking"
        component={TechnicianTrackingScreen}
      />

    </Stack.Navigator>
  );
}
