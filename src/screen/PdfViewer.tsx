import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions, BackHandler, TouchableOpacity, Text } from 'react-native';
import Pdf from 'react-native-pdf';
import { ApplicationScreenProps } from '../navigators/navigations';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const PdfViewer = ({ route }: ApplicationScreenProps) => {
    const navigation = useNavigation();
    const { pdfUri }: any = route.params;

    useEffect(() => {
        const handleBackPress = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);

        return () => backHandler.remove();
    }, [navigation]);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.title}>PDF</Text>
            </View>
            <Pdf
                source={{ uri: pdfUri }}
                style={styles.pdf}
                onLoadComplete={(numberOfPages) => {
                    console.log(`Number of pages: ${numberOfPages}`);
                }}
                onPageChanged={(page, numberOfPages) => {
                    console.log(`Current page: ${page}`);
                }}
                onError={(error) => {
                    console.error('Error while loading PDF:', error);
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    pdf: {
        flex: 1,
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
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
});

export default PdfViewer;
