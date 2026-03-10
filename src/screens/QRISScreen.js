import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';

const QRISScreen = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    // Simple scanning animation
    const scanLineAnim = React.useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scanLineAnim, {
                    toValue: 200,
                    duration: 2000,
                    useNativeDriver: true,
                }),
                Animated.timing(scanLineAnim, {
                    toValue: 0,
                    duration: 2000,
                    useNativeDriver: true,
                })
            ])
        ).start();
    }, []);

    const handleSimulatePayment = () => {
        Alert.alert(
            'QRIS Terdeteksi',
            'Simulasi: Pembayaran QRIS berhasil diproses!',
            [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
    };

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="close" size={28} color={Colors.white} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Scan QRIS</Text>
                <View style={{ width: 28 }} />
            </View>

            <View style={styles.cameraContainer}>
                {/* Simulated Camera Feed / Scanner Box */}
                <View style={styles.scannerBox}>
                    <View style={[styles.corner, styles.cornerTL]} />
                    <View style={[styles.corner, styles.cornerTR]} />
                    <View style={[styles.corner, styles.cornerBL]} />
                    <View style={[styles.corner, styles.cornerBR]} />

                    <Animated.View
                        style={[
                            styles.scanLine,
                            { transform: [{ translateY: scanLineAnim }] }
                        ]}
                    />
                </View>
                <Text style={styles.instructionText}>Arahkan kamera ke QR Code / QRIS</Text>
            </View>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
                <TouchableOpacity style={styles.simulateBtn} onPress={handleSimulatePayment}>
                    <Ionicons name="qr-code-outline" size={24} color={Colors.white} style={{ marginRight: 8 }} />
                    <Text style={styles.simulateText}>Simulasikan Pembayaran</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000', // Camera typical background
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: 20,
        paddingBottom: 16,
        zIndex: 10,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: '600',
    },
    cameraContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scannerBox: {
        width: 250,
        height: 250,
        position: 'relative',
        marginBottom: 30,
        overflow: 'hidden', // Contain the scanline
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: Colors.primary,
    },
    cornerTL: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 16 },
    cornerTR: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 16 },
    cornerBL: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 16 },
    cornerBR: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 16 },
    scanLine: {
        width: '100%',
        height: 3,
        backgroundColor: Colors.primary,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 10,
    },
    instructionText: {
        color: Colors.white,
        fontSize: 14,
        textAlign: 'center',
        opacity: 0.8,
    },
    footer: {
        padding: 24,
        backgroundColor: '#111',
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    simulateBtn: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 16,
        paddingVertical: 16,
    },
    simulateText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: '700',
    },
});

export default QRISScreen;
