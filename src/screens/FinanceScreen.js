import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';

const financeItems = [
    { id: 1, label: 'Pemasukan', amount: 'Rp 12.500.000', icon: 'arrow-down-circle', color: '#4CAF50', sub: 'Bulan ini' },
    { id: 2, label: 'Pengeluaran', amount: 'Rp 3.750.000', icon: 'arrow-up-circle', color: '#EF5350', sub: 'Bulan ini' },
    { id: 3, label: 'Tabungan', amount: 'Rp 45.000.000', icon: 'wallet', color: '#42A5F5', sub: 'Total saldo' },
];

const transactions = [
    { id: 1, name: 'Top Up Saldo', amount: '+ Rp 500.000', time: 'Hari ini, 14:30', icon: 'add-circle', color: '#4CAF50' },
    { id: 2, name: 'Transfer ke Budi', amount: '- Rp 150.000', time: 'Hari ini, 10:15', icon: 'send', color: '#EF5350' },
    { id: 3, name: 'Bayar PLN', amount: '- Rp 350.000', time: 'Kemarin, 09:00', icon: 'flash', color: '#FFA726' },
    { id: 4, name: 'Cashback Promo', amount: '+ Rp 25.000', time: 'Kemarin, 08:45', icon: 'gift', color: '#AB47BC' },
    { id: 5, name: 'Beli Pulsa', amount: '- Rp 50.000', time: '7 Mar 2026', icon: 'phone-portrait', color: '#42A5F5' },
];

const FinanceScreen = () => {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
            <LinearGradient
                colors={[Colors.gradientStart, Colors.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.header, { paddingTop: insets.top + 16 }]}
            >
                <Text style={styles.headerTitle}>Finance</Text>
                <Text style={styles.headerSubtitle}>Ringkasan keuanganmu</Text>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Finance Summary Cards */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.cardsRow}
                >
                    {financeItems.map((item) => (
                        <View key={item.id} style={styles.financeCard}>
                            <View style={[styles.financeIcon, { backgroundColor: item.color + '15' }]}>
                                <Ionicons name={item.icon} size={22} color={item.color} />
                            </View>
                            <Text style={styles.financeLabel}>{item.label}</Text>
                            <Text style={styles.financeAmount}>{item.amount}</Text>
                            <Text style={styles.financeSub}>{item.sub}</Text>
                        </View>
                    ))}
                </ScrollView>

                {/* Recent Transactions */}
                <Text style={styles.sectionTitle}>Transaksi Terakhir</Text>
                {transactions.map((tx) => (
                    <View key={tx.id} style={styles.txCard}>
                        <View style={[styles.txIcon, { backgroundColor: tx.color + '15' }]}>
                            <Ionicons name={tx.icon} size={22} color={tx.color} />
                        </View>
                        <View style={styles.txContent}>
                            <Text style={styles.txName}>{tx.name}</Text>
                            <Text style={styles.txTime}>{tx.time}</Text>
                        </View>
                        <Text style={[styles.txAmount, { color: tx.amount.startsWith('+') ? '#4CAF50' : '#EF5350' }]}>
                            {tx.amount}
                        </Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingHorizontal: 20,
        paddingBottom: 24,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.white,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    cardsRow: {
        padding: 20,
        gap: 12,
    },
    financeCard: {
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 16,
        width: 150,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
    },
    financeIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    financeLabel: {
        fontSize: 12,
        color: Colors.textGray,
        marginBottom: 4,
    },
    financeAmount: {
        fontSize: 16,
        fontWeight: '800',
        color: Colors.textDark,
        marginBottom: 2,
    },
    financeSub: {
        fontSize: 11,
        color: Colors.textGray,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.textDark,
        paddingHorizontal: 20,
        marginBottom: 14,
    },
    txCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        marginHorizontal: 20,
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
    },
    txIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    txContent: {
        flex: 1,
    },
    txName: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textDark,
        marginBottom: 3,
    },
    txTime: {
        fontSize: 11,
        color: Colors.textGray,
    },
    txAmount: {
        fontSize: 14,
        fontWeight: '700',
    },
});

export default FinanceScreen;
