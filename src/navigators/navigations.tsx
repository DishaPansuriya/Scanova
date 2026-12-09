import { StackScreenProps } from "@react-navigation/stack";
export type ApplicationStackParamList = {
    SplashScreen: undefined;
    LoginScreen: undefined;
    HomeScreen: undefined;
    ScannerScreen: undefined;
    SettingScreen: undefined;
    PDFViewerScreen: { scannedImages: string[] };
    PdfViewer: { pdfUri: string };
}
export type ApplicationScreenProps = StackScreenProps<ApplicationStackParamList>