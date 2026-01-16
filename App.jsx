import './global.css';
import { View, Text, Alert } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator';
import CustomToastStack from './src/components/Tost/CustomToastStack';
 import  getFcmToken from './src/services/fcm'
import { useEffect } from 'react';
 
 import CheckStore from './src/components/CheckStore'
 
export default function App() {





  



  
  return (
    <>
      <Provider store={store}>
 

        <RootNavigator />
       
        <CustomToastStack />


      </Provider>
    </>
  );
}



