import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '../constants/colors';

const dailyServices = [
    { id: 1, name: 'Pulsa', icon: 'cellphone-wireless', color: '#1E88E5' },
    { id: 2, name: 'E-Money', icon: 'alpha-e-circle-outline', color: '#0D47A1' },
    { id: 3, name: 'PPOB', icon: 'receipt', color: '#F57C00' },
    { id: 4, name: 'QR Pay', icon: 'qrcode-scan', color: '#424242' },
];

const DailyPayments = () => {
    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>Daily Payments</Text>
                <TouchableOpacity>
                    <Ionicons name="chevron-forward" size={20} color={Colors.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.grid}>
                {dailyServices.map((item) => (
                    <TouchableOpacity key={item.id} style={styles.serviceItem} activeOpacity={0.7}>
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name={item.icon} size={32} color={item.color} />
                        </View>
                        <Text style={styles.serviceLabel}>{item.name}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        marginTop: 24,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.primary,
    },
    grid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    serviceItem: {
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    serviceLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.textDark,
    },
});

export default DailyPayments;
