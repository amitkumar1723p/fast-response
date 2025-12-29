import "./global.css";
import { View, Text } from "react-native";
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator'
import CustomToastStack from './src/components/Tost/CustomToastStack';
import HomeScreen from './src/screens/Home/HomeScreen';
import { NavigationContainer } from '@react-navigation/native';
import Footer from './src/Compoents/Footer/Footer';
import Header from './src/Compoents/Header/Header';

export default function App() {
  return (

    <>
      <Provider store={store}>


        <RootNavigator />
        <CustomToastStack />
        <Header />
        <HomeScreen />
        <Footer />

      </Provider>
    </>

  );
}


