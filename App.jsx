import "./global.css";
import { View, Text } from "react-native";
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator'
import CustomToastStack from './src/components/Tost/CustomToastStack';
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

