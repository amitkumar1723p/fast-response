import 'react-native-gesture-handler'; // FIRST LINE
import { AppRegistry } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import App from './App';
import { name as appName } from './app.json';
import { SafeAreaProvider } from 'react-native-safe-area-context';
const Root = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <App />
    </SafeAreaProvider >
  </GestureHandlerRootView>

);

AppRegistry.registerComponent(appName, () => Root);
