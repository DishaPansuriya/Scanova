import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Alert,
    BackHandler,
} from 'react-native';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ApplicationScreenProps } from '../navigators/navigations';

const HomeScreen = ({ navigation }: ApplicationScreenProps) => {
    const [pdfFiles, setPdfFiles] = useState<string[]>([]);

    useEffect(() => {
        loadPdfFiles();
    }, []);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadPdfFiles();
        });

        return unsubscribe;
    }, [navigation]);

    useEffect(() => {
        const handleBackPress = () => {
            Alert.alert(
                'Exit App',
                'Are you sure you want to exit the app?',
                [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Exit', style: 'destructive', onPress: () => BackHandler.exitApp() },
                ],
                { cancelable: true }
            );
            return true;
        };
        const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
        return () => backHandler.remove();
    }, []);

    const loadPdfFiles = async () => {
        try {
            const folderPath = `${RNFS.DownloadDirectoryPath}/Scanova`;
            const folderExists = await RNFS.exists(folderPath);

            if (!folderExists) {
                setPdfFiles([]);
                return;
            }

            const files = await RNFS.readDir(folderPath);
            const pdfFiles = files
                .filter((file) => file.name.endsWith('.pdf'))
                .map((file) => file.path);

            setPdfFiles(pdfFiles);
        } catch (error) {
            console.error('Error reading PDF files:', error);
        }
    };

    const deletePdf = (filePath: string) => {
        Alert.alert(
            'Confirm Delete',
            'Are you sure you want to delete this file?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await RNFS.unlink(filePath);
                            loadPdfFiles();
                        } catch (error) {
                            console.error('Error deleting file:', error);
                            Alert.alert('Error', 'Failed to delete this file.');
                        }
                    },
                },
            ],
            { cancelable: true }
        );
    };

    const sharePdf = async (filePath: string) => {
        try {
            const options = {
                url: `file://${filePath}`,
                title: 'Share PDF',
                type: 'application/pdf',
            };

            await Share.open(options);
        } catch (error) {
            console.error('Error sharing file:', error);
        }
    };

    const renderItem = ({ item }: { item: string }) => {
        const fileName = item.split('/').pop();
        return (
            <View style={styles.item}>
                <MaterialCommunityIcons name="file-pdf-box" size={24} color="#ff00009e" />
                <TouchableOpacity style={{ flex: 1 }} onPress={() => navigation.navigate('PdfViewer', { pdfUri: item })}>
                    <Text style={styles.fileName}>{fileName}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => deletePdf(item)}>
                    <MaterialCommunityIcons name="delete" size={24} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => sharePdf(item)}>
                    <MaterialCommunityIcons name="share" size={24} color="#fff" />
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.iconButton}
                    onPress={() => navigation.navigate('ScannerScreen')}
                >
                    <MaterialIcons name="document-scanner" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.title}>Scanova PDFs</Text>
                <TouchableOpacity style={styles.settingButton} onPress={() => navigation.navigate('SettingScreen')}>
                    <Ionicons name="settings-sharp" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                {pdfFiles.length === 0 ? (
                    <Text style={styles.emptyText}>No PDFs Found</Text>
                ) : (
                    <FlatList
                        data={pdfFiles}
                        keyExtractor={(item) => item}
                        renderItem={renderItem}
                        style={{ flex: 1 }}
                    />
                )}
            </View>
            <View style={styles.footer}>
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ScannerScreen')}>
                    <Text style={styles.buttonText}>Scan Document</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 45,
        marginBottom: 10,
        justifyContent: 'space-around'
    },
    iconButton: {
        width: 33,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#2F4FCD',
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#2F4FCD',
        marginHorizontal: 30
    },
    settingButton: {
        width: 33,
        height: 36,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#2F4FCD',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        marginTop: 30,
    },
    emptyText: {
        fontSize: 18,
        color: 'gray',
        textAlign: 'center',
        marginTop: 50,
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
    fileName: {
        fontSize: 16,
        color: 'black',
        marginLeft: 10,
    },
    actionButton: {
        marginLeft: 10,
        backgroundColor: '#2F4FCD',
        padding: 8,
        borderRadius: 8,
    },
    footer: {
        padding: 15,
        backgroundColor: '#f5f5f5',
    },
    button: {
        padding: 15,
        backgroundColor: '#2F4FCD',
        alignItems: 'center',
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default HomeScreen;
