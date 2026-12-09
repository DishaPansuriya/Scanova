import React, { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet, BackHandler, View, Text, TouchableOpacity, Alert, Image } from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import { ApplicationScreenProps } from "../navigators/navigations";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SettingScreen = ({ navigation }: ApplicationScreenProps) => {
    const [userData, setUserData] = useState<any>();

    useEffect(() => {
        const handleBackPress = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", handleBackPress);

        const fetchUserData = async () => {
            try {
                const storedData = await AsyncStorage.getItem('userSigninData');
                if (storedData) {
                    const parsedData = JSON.parse(storedData);
                    setUserData(parsedData)
                } else {
                    console.log('No data found in AsyncStorage');
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
            }
        };

        fetchUserData();

        return () => backHandler.remove();
    }, [navigation]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.title}>Setting</Text>
            </View>
            <View style={styles.content}>
                {userData ? (
                    <View style={styles.userInfoContainer}>
                        <Image source={{ uri: userData.user.photo }} style={styles.profileImg} />
                        <Text style={styles.userInfoText}>{userData.user.name}</Text>
                    </View>
                ) : (
                    <Text style={styles.loadingText}>Loading user data...</Text>
                )}
                <TouchableOpacity
                    style={styles.item}
                    onPress={async () => {
                        try {
                            await GoogleSignin.signOut();
                            await AsyncStorage.removeItem('userSigninData');
                            navigation.navigate('LoginScreen');
                        } catch (error) {
                            Alert.alert("Error", "Failed to log out.");
                        }
                    }}
                >
                    <Entypo name="log-out" size={24} color="#ff00009e" />
                    <Text style={styles.logoutBtn}>Log out</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 45,
        marginBottom: 10,
        marginHorizontal: 30
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#2F4FCD',
        marginHorizontal: 30
    },
    backButton: {
        width: 33,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#2F4FCD',
        justifyContent: 'center',
        alignItems: 'center'
    },
    content: {
        flex: 1,
        marginTop: 30,
    },
    userInfoContainer: {
        flexDirection: 'column',
        padding: 15,
        backgroundColor: '#fff',
        marginBottom: 10,
        borderRadius: 8,
        elevation: 1,
        width: '93%',
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center'
    },
    profileImg: {
        height: 100,
        width: 100,
        borderRadius: 50
    },
    userInfoText: {
        fontSize: 18,
        color: 'black',
        marginTop: 10,
        fontWeight: 'bold'
    },
    loadingText: {
        textAlign: 'center',
        fontSize: 16,
        color: 'gray',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#fff',
        marginBottom: 10,
        borderRadius: 8,
        elevation: 1,
        width: '93%',
        alignSelf: 'center',
    },
    logoutBtn: {
        fontSize: 16,
        color: 'black',
        marginLeft: 10,
        fontWeight: 'bold'
    }
});

export default SettingScreen;
