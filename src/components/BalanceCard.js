import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import Colors from '../constants/colors';

const BalanceCard = () => {
    const [isBalanceVisible, setIsBalanceVisible] = useState(true);
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.bgGradientStart, Colors.bgGradientMid, Colors.bgGradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
            >
                {/* Top Section: Wallet Name & Points Badge */}
                <View style={styles.topRow}>
                    <Text style={styles.walletLabel}>TrivPay Cash</Text>

                    <TouchableOpacity style={styles.pointsBadge} activeOpacity={0.7}>
                        <View style={styles.pointsIconContainer}>
                            <Text style={styles.pointsIconText}>T</Text>
                        </View>
                        <Text style={styles.pointsText}>20.000 Points</Text>
                        <Ionicons name="chevron-forward" size={12} color={Colors.white} />
                    </TouchableOpacity>
                </View>

                {/* Middle Section: Total Saldo */}
                <View style={styles.balanceSection}>
                    <View style={styles.balanceLabelRow}>
                        <Text style={styles.balanceLabel}>Total Saldo</Text>
                        <TouchableOpacity
                            onPress={() => setIsBalanceVisible(!isBalanceVisible)}
                            style={styles.eyeBtn}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <Ionicons
                                name={isBalanceVisible ? "eye-outline" : "eye-off-outline"}
                                size={16}
                                color="rgba(255, 255, 255, 0.7)"
                            />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.amountText}>
                        <Text style={styles.currencyText}>Rp </Text>
                        {isBalanceVisible ? '5.760.000' : '••••••••'}
                    </Text>
                </View>

                {/* Bottom Section: Action Icons */}
                <View style={styles.actionsRow}>
                    <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7} onPress={() => navigation.navigate('TopUp')}>
                        <MaterialCommunityIcons name="plus-circle-outline" size={32} color={Colors.white} />
                        <Text style={styles.actionText}>Top Up</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7} onPress={() => navigation.navigate('Transfer')}>
                        <MaterialCommunityIcons name="arrow-up-circle-outline" size={32} color={Colors.white} />
                        <Text style={styles.actionText}>Transfer</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7} onPress={() => Alert.alert('Tarik Tunai', 'Fitur Tarik Tunai sedang dalam pengembangan')}>
                        <MaterialCommunityIcons name="cash-lock-open" size={32} color={Colors.white} />
                        <Text style={styles.actionText}>Tarik Tunai</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionBtn}
                        activeOpacity={0.7}
                        onPress={() => Alert.alert('Info', 'Fitur History sedang dalam pengembangan')}
                    >
                        <Ionicons name="receipt-outline" size={32} color={Colors.white} />
                        <Text style={styles.actionText}>History</Text>
                    </TouchableOpacity>
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        marginTop: -45, // Pulls the card over the header gradient
        zIndex: 10,
    },
    card: {
        borderRadius: 24,
        padding: 20,
        paddingBottom: 24, // Extra padding at bottom for icons
        elevation: 8,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    walletLabel: {
        color: Colors.white,
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    pointsBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.25)', // Semi-transparent pill
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 16,
    },
    pointsIconContainer: {
        backgroundColor: Colors.white,
        width: 14,
        height: 14,
        borderRadius: 7,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 6,
    },
    pointsIconText: {
        color: Colors.primary,
        fontSize: 9,
        fontWeight: '900',
    },
    pointsText: {
        color: Colors.white,
        fontSize: 11,
        fontWeight: '700',
        marginRight: 4,
    },
    balanceSection: {
        marginBottom: 24,
    },
    balanceLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    balanceLabel: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontWeight: '500',
    },
    eyeBtn: {
        marginLeft: 6,
    },
    amountText: {
        color: Colors.white,
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    currencyText: {
        fontSize: 16,
        fontWeight: '700',
    },
    actionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between', // Evenly spaced horizontally
        alignItems: 'flex-start',
        paddingHorizontal: 4,
    },
    actionBtn: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 64, // Ensuring enough width for text wrapping
    },
    actionText: {
        color: Colors.white,
        fontSize: 11,
        fontWeight: '500',
        marginTop: 8,
        textAlign: 'center',
    },
});

export default BalanceCard;
