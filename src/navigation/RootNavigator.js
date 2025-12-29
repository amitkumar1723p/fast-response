import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/Home/HomeScreen';
import LoginScreen from '../screens/Login/LoginScreen';
import LocationScreen from '../screens/LocationScreen/LocationScreen'
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import { navigationRef } from './navigationService';
import AuthStack from './AuthStack'
// import CompleteProfileScreen from '../screens/Login/CompleteProfileScreen';WS

// import CommonStack from './CommonStack';
// import AppStack from './AppStack';

const Stack = createNativeStackNavigator();




export default function RootNavigator() {

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="welcome" component={OnboardingScreen} />
        <Stack.Screen name="home" component={HomeScreen} />
        <Stack.Screen name="Auth" component={AuthStack} />
        <Stack.Screen name="Location" component={LocationScreen} />
      </Stack.Navigator>






    </NavigationContainer>
  );
}









