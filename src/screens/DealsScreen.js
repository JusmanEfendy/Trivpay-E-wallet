import React, { useRef } from 'react';
import { View, Text, StyleSheet, StatusBar, Animated } from 'react-native';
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

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

const DealsScreen = () => {
    const insets = useSafeAreaInsets();
    const scrollY = useRef(new Animated.Value(0)).current;

    // Animasi: Header Collapsing Behavior
    const SCROLL_DISTANCE = 80;

    const headerTranslateY = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [0, -60], // Menyisakan ruang untuk navbar kecil
        extrapolate: 'clamp',
    });

    const subtitleOpacity = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE / 2],
        outputRange: [1, 0], // Subtitle cepat menghilang saat awal scroll
        extrapolate: 'clamp',
    });

    const titleScale = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [1, 0.75], // Mengecilkan font title
        extrapolate: 'clamp',
    });

    const titleTranslateY = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [0, 40], // Memindahkan title ke bawah untuk menyeimbangkan header yang naik
        extrapolate: 'clamp',
    });

    const titleTranslateX = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [0, -20], // Memindahkan sedikit ke kiri untuk mengimbangi scale-down dari titik tengah
        extrapolate: 'clamp',
    });

    const vectorOpacity = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [1, 0], // Opsional: Vector background memudar agar navbar lebih bersih
        extrapolate: 'clamp',
    });

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} translucent={true} />

            <Animated.ScrollView
                style={StyleSheet.absoluteFillObject}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 140 }]}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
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
            </Animated.ScrollView>

            {/* Header diletakkan di bawah ScrollView dalam kode agar posisinya di atas secara z-index */}
            <AnimatedGradient
                colors={[Colors.bgGradientStart, Colors.bgGradientMid, Colors.bgGradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                    styles.header,
                    {
                        paddingTop: insets.top + 16,
                        transform: [{ translateY: headerTranslateY }]
                    }
                ]}
            >
                {/* Flight Map Vectors Overlay (from HomeScreen) */}
                <Animated.View style={[StyleSheet.absoluteFillObject, { opacity: vectorOpacity }]}>
                    <View style={styles.gridOverlay} />
                    <View style={[styles.nodeDot, { top: '30%', left: '20%' }]} />
                    <View style={[styles.nodeDot, { top: '65%', left: '75%' }]} />
                    <View style={[styles.nodeDot, { top: '45%', left: '60%' }]} />
                    <Ionicons name="airplane" size={24} color={Colors.white} style={[styles.vectorPlane, { top: '25%', left: '28%', transform: [{ rotate: '45deg' }] }]} />
                </Animated.View>

                {/* Dark Dim Overlay for Text Legibility */}
                <Animated.View style={[styles.darkOverlay, { opacity: vectorOpacity }]} />

                <View style={styles.headerContentContainer}>
                    <Animated.Text
                        style={[
                            styles.headerTitle,
                            {
                                transform: [
                                    { translateY: titleTranslateY },
                                    { translateX: titleTranslateX },
                                    { scale: titleScale }
                                ]
                            }
                        ]}
                    >
                        Deals & Promo
                    </Animated.Text>
                    <Animated.Text style={[styles.headerSubtitle, { opacity: subtitleOpacity }]}>
                        Temukan penawaran terbaik untukmu
                    </Animated.Text>
                </View>
            </AnimatedGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 140, // Set fixed height to control safe overlap
        zIndex: 10,
        paddingHorizontal: 20,
        paddingBottom: 24,
        overflow: 'hidden',
    },
    headerContentContainer: {
        zIndex: 1, // ensure text sits above vectors
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: Colors.white,
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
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
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        elevation: 6,
        shadowColor: Colors.primary, // Using primary color for a softer modern shadow
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
    },
    dealIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    dealContent: {
        flex: 1,
    },
    dealTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: Colors.textDark,
        marginBottom: 6,
        letterSpacing: -0.3,
    },
    dealDesc: {
        fontSize: 13,
        color: Colors.textGray,
        fontWeight: '500',
    },
    // Same vector styles as HomeScreen
    gridOverlay: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.1,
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
        backgroundColor: Colors.tourOrange,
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
    darkOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.25)', // Slight dark tint to improve text contrast
        zIndex: 0,
    },
});

export default DealsScreen;
