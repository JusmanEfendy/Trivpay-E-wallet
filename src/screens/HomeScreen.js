import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar } from 'react-native';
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
                {/* Clean Metallic Red Gradient Header */}
                <LinearGradient
                    colors={[Colors.bgGradientStart, Colors.bgGradientMid, Colors.bgGradientEnd]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.headerBg, { paddingTop: insets.top + 16 }]}
                >
                    {/* Flight Map Vectors Overlay */}
                    <View style={StyleSheet.absoluteFillObject}>
                        <View style={styles.gridOverlay} />
                        {/* Node dots */}
                        <View style={[styles.nodeDot, { top: '30%', left: '20%' }]} />
                        <View style={[styles.nodeDot, { top: '15%', left: '45%' }]} />
                        <View style={[styles.nodeDot, { top: '65%', left: '75%' }]} />
                        <View style={[styles.nodeDot, { top: '45%', left: '60%' }]} />
                        {/* Airplanes */}
                        <Ionicons name="airplane" size={24} color={Colors.white} style={[styles.vectorPlane, { top: '25%', left: '28%', transform: [{ rotate: '45deg' }] }]} />
                        <Ionicons name="airplane" size={16} color={'rgba(255,255,255,0.5)'} style={[styles.vectorPlane, { top: '15%', left: '60%', transform: [{ rotate: '120deg' }] }]} />
                    </View>

                    {/* Top Bar with TrivGoo Logo implementation */}
                    <View style={styles.topBar}>
                        {/* Recreating TrivGoo logo styling using text */}
                        <View style={styles.logoContainer}>
                            <Text style={styles.logoTextTriv}>Triv</Text>
                            <Text style={styles.logoTextGoo}>Pay</Text>
                            <Ionicons name="airplane" size={16} color={Colors.white} style={styles.planeIcon} />
                        </View>

                        <View style={styles.rightHeaderActions}>
                            <View style={styles.notificationBubble}>
                                <Ionicons name="notifications-outline" size={24} color={Colors.white} />
                                <View style={styles.notificationDot} />
                            </View>
                        </View>
                    </View>

                    {/* Greeting / Subtitle */}
                    <Text style={styles.greetingText}>Selamat malam,</Text>
                    <Text style={styles.userNameText}>John Pratama</Text>

                </LinearGradient>

                <View style={styles.mainContentArea}>
                    {/* Balance Card Component (Floating) */}
                    <BalanceCard />

                    {/* Explore Your Trip Section */}
                    <ExploreYourTrip />

                    {/* Daily Payments Section */}
                    <DailyPayments />

                    {/* Clean Promo Section */}
                    <View style={styles.promoContainer}>
                        <View style={styles.promoHeader}>
                            <Text style={styles.sectionTitle}>Info & Promo</Text>
                            <Text style={styles.seeAllText}>Lihat Semua</Text>
                        </View>
                        <View style={styles.promoCard}>
                            <LinearGradient
                                colors={['#FFF8E1', '#FFE082']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.promoGradient}
                            />
                            <View style={styles.promoContent}>
                                <View style={styles.promoTextContainer}>
                                    <Text style={styles.promoTitle}>Promo Liburan Hemat</Text>
                                    <Text style={styles.promoSubtitle}>Diskon Hingga <Text style={styles.promoHighlight}>50%</Text></Text>
                                    <View style={styles.promoTag}>
                                        <Text style={styles.promoTagText}>Pakai TrivPay</Text>
                                    </View>
                                </View>
                                <View style={styles.promoIconContainer}>
                                    <Ionicons name="airplane" size={48} color={Colors.tourOrange} style={styles.promoAirplane} />
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Extra space for bottom tab */}
                    <View style={{ height: 110 }} />
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background, // Clean bright background
    },
    scrollView: {
        flex: 1,
    },
    headerBg: {
        width: '100%',
        height: 220, // Enough height for the floating card to overlap
        paddingHorizontal: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.2)', // Semi-transparent over red
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderWidth: 1,
    },
    logoTextTriv: {
        fontSize: 20,
        fontWeight: '900',
        color: Colors.white, // White for contrast on red
        letterSpacing: -0.5,
    },
    logoTextGoo: {
        fontSize: 20,
        fontWeight: '800',
        color: Colors.trivgooCoral, // Light coral accent
        letterSpacing: -0.5,
    },
    planeIcon: {
        marginLeft: 2,
        marginTop: -2,
        color: Colors.white,
        transform: [{ rotate: '45deg' }],
    },
    gridOverlay: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.1,
        // Mocking the grid dots from the image using border lines
        borderWidth: 1,
        borderColor: Colors.white,
        borderStyle: 'dashed',
        borderRadius: 200,
        transform: [{ scaleX: 2 }, { scaleY: 0.8 }],
    },
    nodeDot: {
        position: 'absolute',
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.tourOrange, // Yellowish dot like radar
        shadowColor: '#FFD54F',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 6,
        elevation: 4,
    },
    vectorPlane: {
        position: 'absolute',
        opacity: 0.9,
    },
    rightHeaderActions: {
        flexDirection: 'row',
    },
    notificationBubble: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    notificationDot: {
        position: 'absolute',
        top: 10,
        right: 12,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.trivgooCoral,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    greetingText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontWeight: '500',
    },
    userNameText: {
        color: Colors.white,
        fontSize: 20,
        fontWeight: '700',
        marginTop: 2,
    },
    mainContentArea: {
        flex: 1,
    },
    promoContainer: {
        paddingHorizontal: 20,
        marginTop: 24,
    },
    promoHeader: {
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
    seeAllText: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.trivgooCoral,
    },
    promoCard: {
        height: 120,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        flexDirection: 'row',
    },
    promoGradient: {
        ...StyleSheet.absoluteFillObject,
    },
    promoContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    promoTextContainer: {
        flex: 1,
    },
    promoTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.textDark,
        marginBottom: 4,
    },
    promoSubtitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textGray,
        marginBottom: 8,
    },
    promoHighlight: {
        fontSize: 24,
        fontWeight: '900',
        color: Colors.trivgooCoral,
    },
    promoTag: {
        backgroundColor: Colors.trivgooCoral,
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    promoTagText: {
        color: Colors.white,
        fontSize: 10,
        fontWeight: '700',
    },
    promoIconContainer: {
        width: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    promoAirplane: {
        transform: [{ rotate: '30deg' }],
    },
});

export default HomeScreen;
