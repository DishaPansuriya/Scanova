import React, {useEffect, useState} from 'react';
import {
  Alert,
  BackHandler,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {ApplicationScreenProps} from '../../navigators/navigations';

GoogleSignin.configure({
  webClientId:
    '747677296982-p33go3cq3ge3i7gd7mb9ob0u8fvn8icq.apps.googleusercontent.com',
});

const LoginScreen = ({navigation}: ApplicationScreenProps) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const backAction = () => {
      Alert.alert('Hold on!', 'Are you sure you want to close the app?', [
        {text: 'Cancel', onPress: () => null, style: 'cancel'},
        {text: 'YES', onPress: () => BackHandler.exitApp()},
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const signIn = async () => {
    setLoading(true);
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      console.log('response : ', response);

      let data = JSON.stringify(response.data);
      if (isSuccessResponse(response)) {
        await AsyncStorage.setItem('userSigninData', data);
        navigation.navigate('HomeScreen');
        console.log('Log in successfully');
      } else {
        console.log('Sign in was cancelled by user');
      }
    } catch (error) {
      if (isErrorWithCode(error)) {
        console.log('GOOGLE SIGN IN ERROR:', error);
        console.log('ERROR CODE:', error.code);
        console.log('ERROR MESSAGE:', error.message);

        switch (error.code) {
          case statusCodes.IN_PROGRESS:
            Alert.alert('Sign In', 'Sign in is already in progress.');
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            Alert.alert('Sign In', 'Google Play Services are not available.');
            break;
          default:
            Alert.alert('Sign In', 'An error occurred during sign in.');
        }
      } else {
        console.log("An error that's not related to Google Sign-In occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}
      <Image
        source={require('../../assets/images/shadow.png')}
        resizeMode="contain"
        style={styles.shadow1}
      />
      <Image
        source={require('../../assets/images/scan.png')}
        resizeMode="contain"
        style={styles.scanImage}
      />
      <View style={{width: '80%'}}>
        <View style={styles.sloganContainer}>
          <Text style={styles.sloganTitle}>Scan Everywhere</Text>
          <Text style={styles.slogan}>
            Scan documents everywhere everytime from your pocket.
          </Text>
        </View>
      </View>
      <TouchableOpacity
        onPress={signIn}
        style={styles.button}
        disabled={loading}>
        <>
          <Image
            source={require('../../assets/images/google.png')}
            resizeMode="contain"
            style={styles.googleLogo}
          />
          <Text style={styles.textStyle}>Continue with Google</Text>
        </>
      </TouchableOpacity>
      <Image
        source={require('../../assets/images/shadow.png')}
        resizeMode="contain"
        style={styles.shadow2}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    zIndex: 10, // Ensure it appears above other components
  },
  shadow1: {
    width: 700,
    height: 700,
    position: 'absolute',
    bottom: 400,
    right: 220,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2F4FCD',
    width: '80%',
    height: 50,
    paddingVertical: 5,
    borderRadius: 9,
    marginBottom: -50,
    zIndex: 1,
  },
  scanImage: {
    height: '25%',
    width: '55%',
    marginTop: 10,
  },
  textStyle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  shadow2: {
    width: 700,
    height: 700,
    top: 520,
    left: 120,
    position: 'absolute',
  },
  sloganTitle: {
    color: 'black',
    fontSize: 28,
    fontWeight: '900',
  },
  slogan: {
    color: 'black',
    fontSize: 19,
    lineHeight: 30,
    marginTop: 16,
  },
  sloganContainer: {
    width: 250,
  },
  googleLogo: {
    width: 25,
    left: 20,
    position: 'absolute',
  },
});

export default LoginScreen;
