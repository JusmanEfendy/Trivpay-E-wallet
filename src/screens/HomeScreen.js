import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';
import BalanceCard from '../components/BalanceCard';
import ExploreYourTrip from '../components/ExploreYourTrip';
import DailyPayments from '../components/DailyPayments';

const HomeScreen = () => {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                bounces={false}
            >
                {/* Header with Blue Sky Background & Airplane */}
                <ImageBackground
                    source={{ uri: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=1000' }}
                    style={[styles.headerBg, { paddingTop: insets.top + 10 }]}
                    imageStyle={{ opacity: 0.8 }}
                >
                    {/* Top Gradient Overlay to make text readable */}
                    <LinearGradient
                        colors={['rgba(0,0,0,0.6)', 'transparent']}
                        style={StyleSheet.absoluteFillObject}
                    />

                    <View style={styles.topBar}>
                        <View style={styles.logoContainer}>
                            <Text style={styles.appName}>trivpay</Text>
                        </View>
                        <View style={styles.brandContainer}>
                            <Ionicons name="location" size={16} color={Colors.trivgooCoral} />
                            <Text style={styles.brandName}>trivgoo<Text style={styles.planeIcon}>✈</Text></Text>
                        </View>
                    </View>

                    <Text style={styles.headerSubtitle}>Travel & Daily Payments</Text>
                </ImageBackground>

                {/* Balance Card Component */}
                <BalanceCard />

                {/* Explore Your Trip Section */}
                <ExploreYourTrip />

                {/* Daily Payments Section */}
                <DailyPayments />

                {/* Special Promo Section */}
                <View style={styles.promoContainer}>
                    <View style={styles.promoBadge}>
                        <Text style={styles.promoBadgeText}>Special Promo</Text>
                    </View>
                    <ImageBackground
                        source={{ uri: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1000' }}
                        style={styles.promoCard}
                        imageStyle={{ borderRadius: 16 }}
                    >
                        <LinearGradient
                            colors={['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.4)', 'transparent']}
                            start={{ x: 0, y: 0.5 }}
                            end={{ x: 1, y: 0.5 }}
                            style={styles.promoGradient}
                        />
                        <View style={styles.promoContent}>
                            <Text style={styles.promoTitle}>Promo Liburan Hemat</Text>
                            <Text style={styles.promoSubtitle}>Diskon Hingga <Text style={styles.promoHighlight}>50%</Text></Text>
                        </View>
                    </ImageBackground>
                </View>

                {/* Extra space for bottom tab */}
                <View style={{ height: 110 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollView: {
        flex: 1,
    },
    headerBg: {
        width: '100%',
        height: 240,
        paddingHorizontal: 20,
        backgroundColor: Colors.primary, // Fallback color
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        zIndex: 1,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    appName: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.white,
        letterSpacing: -0.5,
    },
    brandContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    brandName: {
        fontSize: 16,
        fontWeight: '800',
        color: Colors.white,
        marginLeft: 4,
    },
    planeIcon: {
        fontSize: 14,
    },
    headerSubtitle: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 14,
        fontWeight: '600',
        marginTop: 10,
        zIndex: 1,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    promoContainer: {
        paddingHorizontal: 20,
        marginTop: 24,
    },
    promoBadge: {
        backgroundColor: '#FF8F00',
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        marginLeft: 12,
        marginBottom: -2,
        zIndex: 1,
    },
    promoBadgeText: {
        color: Colors.white,
        fontWeight: '800',
        fontSize: 12,
    },
    promoCard: {
        height: 120,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    promoGradient: {
        ...StyleSheet.absoluteFillObject,
    },
    promoContent: {
        padding: 16,
        flex: 1,
        justifyContent: 'center',
    },
    promoTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.primary,
        marginBottom: 4,
    },
    promoSubtitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textDark,
    },
    promoHighlight: {
        fontSize: 28,
        fontWeight: '900',
        color: Colors.trivgooCoral,
    },
});

export default HomeScreen;
