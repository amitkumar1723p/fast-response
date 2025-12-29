import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/Splash/SplashScreen';
import AboutScreen from '../screens/About/about';

const Stack = createNativeStackNavigator();

export default function CommonStack() {

    // Common Stack me wo screens aati hain jo user login ho ya na ho dono condition me dikh sakti hain, jaise Splash, About, Terms, Help, Maintenance etc.
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="About" component={AboutScreen} />
        </Stack.Navigator>
    );
}
