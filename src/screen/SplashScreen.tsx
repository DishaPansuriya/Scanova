import { Image, SafeAreaView, StyleSheet, Text } from "react-native";
import { ApplicationScreenProps } from "../navigators/navigations";
import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SplashScreen = ({ navigation }: ApplicationScreenProps) => {
    useEffect(() => {
        const checkLoginStatus = async () => {
            try {
                const userData = await AsyncStorage.getItem("userSigninData");
                if (userData) {
                    navigation.replace("HomeScreen");
                } else {
                    navigation.replace("LoginScreen");
                }
            } catch (error) {
                console.error("Error checking login status: ", error);
                navigation.replace("LoginScreen");
            }
        }
        setTimeout(() => {
            checkLoginStatus();
        }, 1500);
    }, [navigation]);

    return (
        <SafeAreaView style={styles.container}>
            <Image
                source={require('../assets/images/rectangle.png')}
                resizeMode="contain"
                style={{
                    position: 'absolute',
                    width: "55%",
                    right: -10,
                    bottom: -440
                }} />
            <Image
                source={require('../assets/images/logo.png')}
                resizeMode="contain"
                style={styles.imageStyle}
            />
            <Text style={styles.textStyle}>Scanova</Text>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageStyle: {
        width: 100,
        height: 100
    },
    textStyle: {
        color: '#2F4FCD',
        fontSize: 30,
        fontWeight: '900',
        marginTop: 10
    }
});

export default SplashScreen