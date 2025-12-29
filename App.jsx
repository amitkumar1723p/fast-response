import './global.css';
import { View, Text } from 'react-native';
import firebase from '@react-native-firebase/app';

import RootNavigator from './src/navigation/RootNavigator';
import HomeScreen from './src/screens/Home/HomeScreen';
import { NavigationContainer } from '@react-navigation/native';
import Footer from './src/components/Footer/Footer';
import Header from './src/components/Header/Header';

export default function App() {
  return (
    <>
      {/* <RootNavigator /> */}
      <NavigationContainer>
        <Header />
        <HomeScreen />
        <Footer />
      </NavigationContainer>
    </>
  );
}
