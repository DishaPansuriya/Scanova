// import React, { useState, useEffect } from 'react';
// import {
//     Image,
//     Alert,
//     View,
//     StyleSheet,
//     TouchableOpacity,
//     Text,
//     SafeAreaView,
//     FlatList,
//     TextInput,
//     Modal,
//     BackHandler,
// } from 'react-native';
// import RNFS from 'react-native-fs';
// import { PDFDocument } from 'pdf-lib';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { Buffer } from 'buffer';
// import { ApplicationScreenProps } from '../navigators/navigations';

// declare const global: any;
// global.Buffer = global.Buffer || Buffer;

// const PDFViewerScreen = ({ route, navigation }: ApplicationScreenProps) => {
//     const { scannedImages }: any = route.params;
//     const [images, setImages] = useState<string[]>(scannedImages || []);
//     const [loading, setLoading] = useState(false);
//     const [isModalVisible, setIsModalVisible] = useState(false);
//     const [pdfName, setPdfName] = useState<string>('');

//     useEffect(() => {
//         const handleBackPress = () => {
//             navigation.navigate('ScannerScreen');
//             return true;
//         };

//         const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);

//         return () => backHandler.remove();
//     }, [navigation]);

//     const removeImage = (uri: string) => {
//         const updatedImages = images.filter((image) => image !== uri);
//         setImages(updatedImages);

//         if (updatedImages.length === 0) {
//             navigation.navigate('ScannerScreen');
//         }
//     };

//     const openSaveDialog = () => {
//         if (images.length === 0) {
//             Alert.alert('Error', 'No images to convert to PDF.');
//             return;
//         }
//         setIsModalVisible(true);
//     };

//     const savePDFWithName = async () => {
//         setIsModalVisible(false);
//         setLoading(true);
//         try {
//             const sanitizedPdfName = pdfName.trim().replace(/\s+/g, '_');

//             const pdfDoc = await PDFDocument.create();

//             for (const imageUri of images) {
//                 const imagePath = imageUri.startsWith('file://') ? imageUri.replace('file://', '') : imageUri;

//                 const imageBase64 = await RNFS.readFile(imagePath, 'base64');

//                 const jpgImage = await pdfDoc.embedJpg(imageBase64);

//                 const pageWidth = 595.28;
//                 const pageHeight = 841.89;
//                 const { width: imgWidth, height: imgHeight } = jpgImage;

//                 const scale = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);
//                 const scaledWidth = imgWidth * scale;
//                 const scaledHeight = imgHeight * scale;

//                 const page = pdfDoc.addPage([pageWidth, pageHeight]);

//                 const x = (pageWidth - scaledWidth) / 2;
//                 const y = (pageHeight - scaledHeight) / 2;

//                 page.drawImage(jpgImage, {
//                     x,
//                     y,
//                     width: scaledWidth,
//                     height: scaledHeight,
//                 });
//             }

//             const pdfBytes = await pdfDoc.save();

//             await saveToExternalStorage(pdfBytes, sanitizedPdfName);

//             navigation.navigate('HomeScreen');
//         } catch (error) {
//             console.error('Error creating PDF:', error);
//             Alert.alert('Error', 'Failed to create PDF. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const saveToExternalStorage = async (pdfBytes: Uint8Array, fileName: string) => {
//         try {
//             const folderPath = `${RNFS.DownloadDirectoryPath}/Scanova`;

//             const folderExists = await RNFS.exists(folderPath);

//             if (!folderExists) {
//                 await RNFS.mkdir(folderPath);
//                 console.log('Folder created:', folderPath);
//             }

//             let pdfPath = `${folderPath}/${fileName}.pdf`;
//             let counter = 1;

//             while (await RNFS.exists(pdfPath)) {
//                 pdfPath = `${folderPath}/${fileName}(${counter}).pdf`;
//                 counter++;
//             }

//             await RNFS.writeFile(pdfPath, Buffer.from(pdfBytes).toString('base64'), 'base64');
//             Alert.alert('Success', `PDF saved to: ${pdfPath}`);
//         } catch (error) {
//             console.error('Error saving to external storage:', error);
//             Alert.alert('Error', 'Failed to save PDF. Please try again.');
//         }
//     };

//     const renderItem = ({ item }: { item: string }) => (
//         <View style={styles.imageContainer}>
//             <Image resizeMode="cover" style={styles.image} source={{ uri: item }} />
//             <TouchableOpacity style={styles.closeIconContainer} onPress={() => removeImage(item)}>
//                 <MaterialIcons name="close" size={20} color="#fff" />
//             </TouchableOpacity>
//         </View>
//     );

//     return (
//         <SafeAreaView style={{ flex: 1 }}>
//             <View style={styles.header}>
//                 <Ionicons name="document-text" size={26} color="#fff" />
//                 <Text style={styles.headerText}>Your Document</Text>
//             </View>
//             <View style={{ flex: 1, marginHorizontal: 20, marginTop: 16 }}>
//                 <FlatList
//                     data={images}
//                     keyExtractor={(item) => item}
//                     renderItem={renderItem}
//                     numColumns={2}
//                     columnWrapperStyle={styles.columnWrapper}
//                 />
//             </View>
//             <TouchableOpacity style={styles.button} disabled={loading} onPress={openSaveDialog}>
//                 <Text style={{ fontSize: 16, color: '#fff' }}>
//                     {loading ? 'Processing...' : 'Download PDF'}
//                 </Text>
//             </TouchableOpacity>
//             <Modal visible={isModalVisible} transparent>
//                 <View style={styles.modalContainer}>
//                     <View style={styles.modalContent}>
//                         <Text style={{ fontSize: 18, marginBottom: 10 }}>Enter PDF Name</Text>
//                         <TextInput
//                             style={styles.input}
//                             value={pdfName}
//                             onChangeText={setPdfName}
//                             placeholder="Enter file name"
//                             placeholderTextColor={'gray'}
//                             cursorColor={'black'}
//                         />
//                         <View style={styles.modalButtons}>
//                             <TouchableOpacity
//                                 style={[styles.modalButton, { backgroundColor: pdfName.trim() ? '#2F4FCD' : '#ccc' }]}
//                                 onPress={savePDFWithName}
//                                 disabled={!pdfName.trim()}
//                             >
//                                 <Text style={{ color: '#fff' }}>Save</Text>
//                             </TouchableOpacity>
//                             <TouchableOpacity
//                                 style={[styles.modalButton, { backgroundColor: '#ccc' }]}
//                                 onPress={() => {
//                                     setIsModalVisible(false);
//                                     setPdfName('');
//                                 }}
//                             >
//                                 <Text>Cancel</Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </Modal>
//         </SafeAreaView>
//     );
// };

// const styles = StyleSheet.create({
//     header: {
//         height: 100,
//         backgroundColor: '#2F4FCD',
//         flexDirection: 'row',
//         alignItems: 'center',
//         paddingLeft: 30,
//     },
//     headerText: {
//         fontSize: 26,
//         color: 'white',
//         fontWeight: 'bold',
//         marginLeft: 10,
//     },
//     columnWrapper: {
//         justifyContent: 'space-between',
//     },
//     imageContainer: {
//         margin: 10,
//         position: 'relative',
//         width: '45%',
//     },
//     image: {
//         width: '100%',
//         height: 250,
//         borderRadius: 8,
//         backgroundColor: '#f0f0f0',
//     },
//     closeIconContainer: {
//         position: 'absolute',
//         top: 10,
//         right: 10,
//         backgroundColor: 'rgba(0, 0, 0, 0.6)',
//         borderRadius: 20,
//         padding: 5,
//         zIndex: 1,
//     },
//     button: {
//         width: '80%',
//         height: 50,
//         backgroundColor: '#2F4FCD',
//         justifyContent: 'center',
//         alignItems: 'center',
//         alignSelf: 'center',
//         marginBottom: 20,
//         borderRadius: 8,
//     },
//     modalContainer: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     },
//     modalContent: {
//         backgroundColor: '#fff',
//         borderRadius: 8,
//         padding: 20,
//         width: '80%',
//         alignItems: 'center',
//     },
//     input: {
//         width: '100%',
//         borderWidth: 1,
//         borderColor: '#ccc',
//         borderRadius: 8,
//         padding: 10,
//         marginBottom: 20,
//         color: 'black',
//     },
//     modalButtons: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         width: '100%',
//     },
//     modalButton: {
//         flex: 1,
//         padding: 10,
//         margin: 5,
//         borderRadius: 8,
//         alignItems: 'center',
//     },
// });

// export default PDFViewerScreen;

import React, {useState, useEffect} from 'react';
import {
  Image,
  Alert,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  SafeAreaView,
  FlatList,
  TextInput,
  Modal,
  BackHandler,
} from 'react-native';
import RNFS from 'react-native-fs';
import {PDFDocument} from 'pdf-lib';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Buffer} from 'buffer';
import {ApplicationScreenProps} from '../navigators/navigations';

declare const global: any;
global.Buffer = global.Buffer || Buffer;

const PDFViewerScreen = ({route, navigation}: ApplicationScreenProps) => {
  const {scannedImages}: any = route.params;
  const [images, setImages] = useState<string[]>(scannedImages || []);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [pdfName, setPdfName] = useState<string>('');

  useEffect(() => {
    const handleBackPress = () => {
      navigation.navigate('ScannerScreen');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress,
    );

    return () => backHandler.remove();
  }, [navigation]);

  const removeImage = (uri: string) => {
    const updatedImages = images.filter(image => image !== uri);
    setImages(updatedImages);

    if (updatedImages.length === 0) {
      navigation.navigate('ScannerScreen');
    }
  };

  const openSaveDialog = () => {
    if (images.length === 0) {
      Alert.alert('Error', 'No images to convert to PDF.');
      return;
    }
    setIsModalVisible(true);
  };

  const savePDFWithName = async () => {
    const sanitizedPdfName = pdfName.trim().replace(/\s+/g, '_');

    const isValidName = /^[A-Za-z0-9]+[A-Za-z0-9_\-]*$/.test(sanitizedPdfName);

    if (!isValidName) {
      Alert.alert(
        'Invalid Name',
        'PDF name must contain at least one alphanumeric character.',
      );
      return;
    }

    setIsModalVisible(false);
    setLoading(true);
    try {
      const pdfDoc = await PDFDocument.create();

      for (const imageUri of images) {
        const imagePath = imageUri.startsWith('file://')
          ? imageUri.replace('file://', '')
          : imageUri;

        const imageBase64 = await RNFS.readFile(imagePath, 'base64');

        const jpgImage = await pdfDoc.embedJpg(imageBase64);

        const pageWidth = 595.28;
        const pageHeight = 841.89;
        const {width: imgWidth, height: imgHeight} = jpgImage;

        const scale = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);
        const scaledWidth = imgWidth * scale;
        const scaledHeight = imgHeight * scale;

        const page = pdfDoc.addPage([pageWidth, pageHeight]);

        const x = (pageWidth - scaledWidth) / 2;
        const y = (pageHeight - scaledHeight) / 2;

        page.drawImage(jpgImage, {
          x,
          y,
          width: scaledWidth,
          height: scaledHeight,
        });
      }

      const pdfBytes = await pdfDoc.save();

      await saveToExternalStorage(pdfBytes, sanitizedPdfName);

      navigation.navigate('HomeScreen');
    } catch (error) {
      console.error('Error creating PDF:', error);
      Alert.alert('Error', 'Failed to create PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const saveToExternalStorage = async (
    pdfBytes: Uint8Array,
    fileName: string,
  ) => {
    try {
      const folderPath = `${RNFS.DownloadDirectoryPath}/Scanova`;

      const folderExists = await RNFS.exists(folderPath);

      if (!folderExists) {
        await RNFS.mkdir(folderPath);
        console.log('Folder created:', folderPath);
      }

      let pdfPath = `${folderPath}/${fileName}.pdf`;
      let counter = 1;

      while (await RNFS.exists(pdfPath)) {
        pdfPath = `${folderPath}/${fileName}(${counter}).pdf`;
        counter++;
      }

      await RNFS.writeFile(
        pdfPath,
        Buffer.from(pdfBytes).toString('base64'),
        'base64',
      );
      Alert.alert('Success', `PDF saved to: ${pdfPath}`);
    } catch (error) {
      console.error('Error saving to external storage:', error);
      Alert.alert('Error', 'Failed to save PDF. Please try again.');
    }
  };

  const renderItem = ({item}: {item: string}) => (
    <View style={styles.imageContainer}>
      <Image resizeMode="cover" style={styles.image} source={{uri: item}} />
      <TouchableOpacity
        style={styles.closeIconContainer}
        onPress={() => removeImage(item)}>
        <MaterialIcons name="close" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#f5f5f5'}}>
      <View style={styles.header}>
        <Ionicons name="document-text" size={26} color="#fff" />
        <Text style={styles.headerText}>Your Document</Text>
      </View>
      <View style={{flex: 1, marginHorizontal: 20, marginTop: 16}}>
        <FlatList
          data={images}
          keyExtractor={item => item}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
        />
      </View>
      <TouchableOpacity
        style={styles.button}
        disabled={loading}
        onPress={openSaveDialog}>
        <Text style={{fontSize: 16, color: '#fff'}}>
          {loading ? 'Processing...' : 'Download PDF'}
        </Text>
      </TouchableOpacity>
      <Modal visible={isModalVisible} transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={{fontSize: 18, marginBottom: 10}}>Enter PDF Name</Text>
            <TextInput
              style={styles.input}
              value={pdfName}
              onChangeText={setPdfName}
              placeholder="Enter file name"
              placeholderTextColor={'gray'}
              cursorColor={'black'}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  {backgroundColor: pdfName.trim() ? '#2F4FCD' : '#ccc'},
                ]}
                onPress={savePDFWithName}
                disabled={!pdfName.trim()}>
                <Text style={{color: '#fff'}}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, {backgroundColor: '#ccc'}]}
                onPress={() => {
                  setIsModalVisible(false);
                  setPdfName('');
                }}>
                <Text>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 100,
    backgroundColor: '#2F4FCD',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 30,
  },
  headerText: {
    fontSize: 26,
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  imageContainer: {
    margin: 10,
    position: 'relative',
    width: '45%',
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  closeIconContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    padding: 5,
    zIndex: 1,
  },
  button: {
    width: '80%',
    height: 50,
    backgroundColor: '#2F4FCD',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
    borderRadius: 8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    color: 'black',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    padding: 10,
    margin: 5,
    borderRadius: 8,
    alignItems: 'center',
  },
});

export default PDFViewerScreen;
