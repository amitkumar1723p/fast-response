import './global.css';
import { View, Text, Alert, StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator';
import CustomToastStack from './src/components/Tost/CustomToastStack';
import getFcmToken from './src/services/fcm'
import { useEffect } from 'react';

import CheckStore from './src/components/CheckStore'
import { searchFailed, searchStarted, searchSuccess } from "./src/redux/slices/searchSlice";
// ./../redux/slices/searchSlice
import { useSelector } from "react-redux";
export default function App() {




  const apiCache = useSelector((state) => state.api.queries);

  useEffect(() => {
    console.log("🧠 RTK QUERY CACHE:", apiCache);
  }, [apiCache]);







  return (
    <>

      <RootNavigator />
      <CustomToastStack />

    </>
  );
}



