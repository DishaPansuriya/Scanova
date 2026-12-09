import { useState, useEffect } from 'react';
import {
    Alert,
    View,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import DocumentScanner from 'react-native-document-scanner-plugin';
import { ApplicationScreenProps } from '../navigators/navigations';

const ScannerScreen = ({ navigation }: ApplicationScreenProps) => {
    const [isProcessing, setIsProcessing] = useState(true);
    const [isCanceled, setIsCanceled] = useState(false);

    const scanDocument = async () => {
        try {
            const response: any = await DocumentScanner.scanDocument();
            console.log('response : ', response);

            if (response?.status?.toLowerCase() === 'success') {
                console.log('Scanned Images:', response.scannedImages);
                navigation.replace('PDFViewerScreen', { scannedImages: response.scannedImages });
            } else if (
                response?.status?.toLowerCase() === 'canceled' ||
                response?.status?.toLowerCase() === 'cancel'
            ) {
                console.log('Scanning canceled');
                handleCancel();
            } else if (response?.status?.toLowerCase() === 'error') {
                console.error('Scanning failed:', response.errorDetails);
                Alert.alert('Error', 'Failed to scan the document. Please try again.');
            }
        } catch (error) {
            console.error('Unexpected error during scanning:', error);
            Alert.alert('Error', 'An unexpected error occurred. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleCancel = () => {
        setIsCanceled(true);
        navigation.navigate('HomeScreen')
    };

    useEffect(() => {
        scanDocument();

        return () => { };
    }, []);

    if (isCanceled) {
        return null;
    }

    if (isProcessing) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return null;
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default ScannerScreen;
