import 'react-native-gesture-handler'; // FIRST LINE
import 'react-native-reanimated'; // 👈 MUST BE HERE
import { AppRegistry } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import App from './App';
import { name as appName } from './app.json';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
const Root = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>

    <SafeAreaProvider>
      <Provider store={store}>
      <BottomSheetModalProvider>
        <App />
      </BottomSheetModalProvider>
    </Provider>
    </SafeAreaProvider >
  </GestureHandlerRootView>

);

AppRegistry.registerComponent(appName, () => Root);
