import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';

const deals = [
    {
        id: 1,
        title: 'Cashback 25% Belanja Online',
        desc: 'Berlaku hingga 31 Maret 2026',
        icon: 'cart-outline',
        color: '#E8664A',
    },
    {
        id: 2,
        title: 'Diskon Ongkir Rp 10.000',
        desc: 'Min. transaksi Rp 50.000',
        icon: 'bicycle-outline',
        color: '#42A5F5',
    },
    {
        id: 3,
        title: 'Voucher Makan Rp 20.000',
        desc: 'Berlaku di restoran partner',
        icon: 'restaurant-outline',
        color: '#66BB6A',
    },
    {
        id: 4,
        title: 'Cashback 15% Top Up Game',
        desc: 'Maks. cashback Rp 25.000',
        icon: 'game-controller-outline',
        color: '#AB47BC',
    },
];

const DealsScreen = () => {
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
                <Text style={styles.headerTitle}>Deals & Promo</Text>
                <Text style={styles.headerSubtitle}>Temukan penawaran terbaik untukmu</Text>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {deals.map((deal) => (
                    <View key={deal.id} style={styles.dealCard}>
                        <View style={[styles.dealIconContainer, { backgroundColor: deal.color + '15' }]}>
                            <Ionicons name={deal.icon} size={28} color={deal.color} />
                        </View>
                        <View style={styles.dealContent}>
                            <Text style={styles.dealTitle}>{deal.title}</Text>
                            <Text style={styles.dealDesc}>{deal.desc}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={Colors.textGray} />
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
        padding: 20,
        paddingBottom: 100,
    },
    dealCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
    },
    dealIconContainer: {
        width: 52,
        height: 52,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    dealContent: {
        flex: 1,
    },
    dealTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.textDark,
        marginBottom: 4,
    },
    dealDesc: {
        fontSize: 12,
        color: Colors.textGray,
    },
});

export default DealsScreen;
