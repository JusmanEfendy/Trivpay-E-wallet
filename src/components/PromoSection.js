import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75;

const promos = [
    {
        id: 1,
        title: 'Cashback 50%',
        subtitle: 'Bayar tagihan listrik pakai TrivPay',
        gradient: ['#E8664A', '#FF8A65'],
        icon: 'flash',
    },
    {
        id: 2,
        title: 'Gratis Transfer',
        subtitle: 'Transfer ke bank mana saja tanpa biaya',
        gradient: ['#42A5F5', '#64B5F6'],
        icon: 'swap-horizontal',
    },
    {
        id: 3,
        title: 'Diskon 30%',
        subtitle: 'Beli pulsa & paket data hemat',
        gradient: ['#66BB6A', '#81C784'],
        icon: 'phone-portrait',
    },
];

const PromoCard = ({ promo }) => (
    <LinearGradient
        colors={promo.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.promoCard}
    >
        <View style={styles.promoContent}>
            <View style={styles.promoTextContainer}>
                <Text style={styles.promoTitle}>{promo.title}</Text>
                <Text style={styles.promoSubtitle}>{promo.subtitle}</Text>
            </View>
            <View style={styles.promoIconContainer}>
                <Ionicons name={promo.icon} size={40} color="rgba(255,255,255,0.3)" />
            </View>
        </View>
    </LinearGradient>
);

const PromoSection = () => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.sectionTitle}>Info dan Promo Spesial</Text>
                <TouchableOpacity activeOpacity={0.7}>
                    <Text style={styles.seeAll}>Lihat Semua</Text>
                </TouchableOpacity>
            </View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                decelerationRate="fast"
                snapToInterval={CARD_WIDTH + 12}
            >
                {promos.map((promo) => (
                    <PromoCard key={promo.id} promo={promo} />
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 24,
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 14,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.textDark,
    },
    seeAll: {
        fontSize: 13,
        color: Colors.primary,
        fontWeight: '600',
    },
    scrollContent: {
        paddingHorizontal: 20,
    },
    promoCard: {
        width: CARD_WIDTH,
        borderRadius: 16,
        padding: 20,
        marginRight: 12,
        minHeight: 120,
    },
    promoContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flex: 1,
    },
    promoTextContainer: {
        flex: 1,
        paddingRight: 10,
    },
    promoTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: Colors.white,
        marginBottom: 6,
    },
    promoSubtitle: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.85)',
        lineHeight: 18,
    },
    promoIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default PromoSection;
