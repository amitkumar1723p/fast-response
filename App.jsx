import "./global.css";
import { View, Text } from "react-native";

 import RootNavigator from './src/navigation/RootNavigator'
export default function App() {
  return (

     <>
     <RootNavigator />
      {/* <View className="flex-1 items-center justify-center bg-red-500">
      <Text className="text-white text-xl font-bold">
         Fast Response App 🚀
      </Text>ß
    </View> */}
     </>
   
  );
}

 