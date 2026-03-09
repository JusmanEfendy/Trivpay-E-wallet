import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';

const ScanScreen = () => {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.secondary} />
            <View style={[styles.content, { paddingTop: insets.top + 40 }]}>
                {/* Scanner Frame */}
                <View style={styles.scannerFrame}>
                    <View style={[styles.corner, styles.topLeft]} />
                    <View style={[styles.corner, styles.topRight]} />
                    <View style={[styles.corner, styles.bottomLeft]} />
                    <View style={[styles.corner, styles.bottomRight]} />
                    <Ionicons name="qr-code-outline" size={80} color="rgba(232,102,74,0.3)" />
                </View>

                <Text style={styles.title}>Scan QR Code</Text>
                <Text style={styles.subtitle}>Arahkan kamera ke QR Code{'\n'}untuk melakukan pembayaran</Text>

                {/* Action Buttons */}
                <View style={styles.actions}>
                    <View style={styles.actionItem}>
                        <View style={styles.actionIcon}>
                            <Ionicons name="image-outline" size={24} color={Colors.primary} />
                        </View>
                        <Text style={styles.actionLabel}>Galeri</Text>
                    </View>
                    <View style={styles.actionItem}>
                        <View style={styles.actionIcon}>
                            <Ionicons name="flashlight-outline" size={24} color={Colors.primary} />
                        </View>
                        <Text style={styles.actionLabel}>Flash</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.secondary,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
    },
    scannerFrame: {
        width: 220,
        height: 220,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
        position: 'relative',
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: Colors.primary,
    },
    topLeft: {
        top: 0,
        left: 0,
        borderTopWidth: 4,
        borderLeftWidth: 4,
        borderTopLeftRadius: 12,
    },
    topRight: {
        top: 0,
        right: 0,
        borderTopWidth: 4,
        borderRightWidth: 4,
        borderTopRightRadius: 12,
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        borderBottomWidth: 4,
        borderLeftWidth: 4,
        borderBottomLeftRadius: 12,
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        borderBottomWidth: 4,
        borderRightWidth: 4,
        borderBottomRightRadius: 12,
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.white,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 40,
    },
    actions: {
        flexDirection: 'row',
        gap: 40,
    },
    actionItem: {
        alignItems: 'center',
    },
    actionIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(232,102,74,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    actionLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        fontWeight: '600',
    },
});

export default ScanScreen;
