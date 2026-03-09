import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '../constants/colors';

const BalanceCard = () => {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.primaryLight, Colors.primary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
            >
                <View style={styles.headerRow}>
                    <Text style={styles.walletLabel}>Trivpay E-Wallet</Text>
                    <Ionicons name="business" size={24} color={Colors.white} style={styles.bankIcon} />
                </View>

                <View style={styles.balanceContainer}>
                    <Text style={styles.currency}>Rp</Text>
                    <Text style={styles.amount}>5.760.000</Text>
                </View>

                <View style={styles.actionsRow}>
                    <TouchableOpacity style={[styles.actionBtn, styles.topUpBtn]} activeOpacity={0.8}>
                        <MaterialCommunityIcons name="home-export-outline" size={20} color={Colors.white} />
                        <Text style={styles.actionText}>Top Up</Text>
                        <Ionicons name="chevron-forward" size={16} color={Colors.white} />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.actionBtn, styles.withdrawBtn]} activeOpacity={0.8}>
                        <MaterialCommunityIcons name="credit-card-minus-outline" size={20} color={Colors.white} />
                        <Text style={styles.actionText}>Withdraw</Text>
                        <Ionicons name="chevron-forward" size={16} color={Colors.white} />
                    </TouchableOpacity>
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        marginTop: -40,
        zIndex: 10,
    },
    card: {
        borderRadius: 16,
        padding: 20,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    walletLabel: {
        color: Colors.white,
        fontSize: 14,
        fontWeight: '600',
    },
    bankIcon: {
        opacity: 0.8,
    },
    balanceContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    currency: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: '600',
        marginTop: 4,
        marginRight: 4,
    },
    amount: {
        color: Colors.white,
        fontSize: 32,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    actionBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 10,
        gap: 6,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    topUpBtn: {
        backgroundColor: '#FF8F00', // Orange button
    },
    withdrawBtn: {
        backgroundColor: '#D32F2F', // Red button
    },
    actionText: {
        color: Colors.white,
        fontWeight: '700',
        fontSize: 14,
    },
});

export default BalanceCard;
