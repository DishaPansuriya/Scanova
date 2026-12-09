import { createStackNavigator } from "@react-navigation/stack";
import SplashScreen from "../screen/SplashScreen";
import LoginScreen from "../screen/Auth/LoginScreen";
import HomeScreen from "../screen/HomeScreen";
import ScannerScreen from "../screen/ScannerScreen";
import PDFViewerScreen from "../screen/PDFViewerScreen";
import SettingScreen from "../screen/SettingScreen";
import PdfViewer from "../screen/PdfViewer";
const MyStack = () => {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={'SplashScreen'}>
            <Stack.Screen name="SplashScreen" component={SplashScreen} />
            <Stack.Screen name="LoginScreen" component={LoginScreen} />
            <Stack.Screen name="HomeScreen" component={HomeScreen} />
            <Stack.Screen name="ScannerScreen" component={ScannerScreen} />
            <Stack.Screen name="PDFViewerScreen" component={PDFViewerScreen} />
            <Stack.Screen name="SettingScreen" component={SettingScreen} />
            <Stack.Screen name="PdfViewer" component={PdfViewer} />
        </Stack.Navigator>
    )
};

export default MyStack;