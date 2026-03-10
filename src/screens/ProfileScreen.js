import React, { useRef } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';

const menuItems = [
    { id: 1, icon: 'person-outline', label: 'Edit Profil', color: Colors.primary },
    { id: 2, icon: 'shield-checkmark-outline', label: 'Keamanan', color: '#42A5F5' },
    { id: 3, icon: 'card-outline', label: 'Metode Pembayaran', color: '#66BB6A' },
    { id: 4, icon: 'notifications-outline', label: 'Notifikasi', color: '#FFA726' },
    { id: 5, icon: 'help-circle-outline', label: 'Bantuan', color: '#AB47BC' },
    { id: 6, icon: 'document-text-outline', label: 'Syarat & Ketentuan', color: '#78909C' },
    { id: 7, icon: 'information-circle-outline', label: 'Tentang TrivPay', color: '#E8664A' },
];

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

const ProfileScreen = () => {
    const insets = useSafeAreaInsets();
    const scrollY = useRef(new Animated.Value(0)).current;

    // Animasi: Header Collapsing Behavior
    const SCROLL_DISTANCE = 80;

    const headerTranslateY = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [0, -60], // Menyisakan ruang untuk navbar kecil
        extrapolate: 'clamp',
    });

    const badgeOpacity = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE / 2],
        outputRange: [1, 0], // Badge cepat menghilang saat awal scroll
        extrapolate: 'clamp',
    });

    const avatarScale = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [1, 0.75], // Mengecilkan avatar dan text
        extrapolate: 'clamp',
    });

    const avatarTranslateY = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [0, 40], // Memindahkan title ke bawah menyeimbangkan header yang naik
        extrapolate: 'clamp',
    });

    const avatarTranslateX = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [0, -20], // Memindahkan sedikit ke kiri 
        extrapolate: 'clamp',
    });

    const vectorOpacity = scrollY.interpolate({
        inputRange: [0, SCROLL_DISTANCE],
        outputRange: [1, 0], // Opsional: Vector background memudar
        extrapolate: 'clamp',
    });

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} translucent={true} />

            <Animated.ScrollView
                style={StyleSheet.absoluteFillObject}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 160 }]}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
            >
                {/* Menu Items */}
                <View style={styles.menuContainer}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity key={item.id} style={styles.menuItem} activeOpacity={0.7}>
                            <View style={[styles.menuIcon, { backgroundColor: item.color + '15' }]}>
                                <Ionicons name={item.icon} size={22} color={item.color} />
                            </View>
                            <Text style={styles.menuLabel}>{item.label}</Text>
                            <Ionicons name="chevron-forward" size={18} color={Colors.textGray} />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton} activeOpacity={0.7}>
                    <Ionicons name="log-out-outline" size={20} color="#EF5350" />
                    <Text style={styles.logoutText}>Keluar</Text>
                </TouchableOpacity>

                <Text style={styles.version}>TrivPay v1.0.0</Text>
            </Animated.ScrollView>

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
                    <Animated.View
                        style={[
                            styles.avatarContainer,
                            {
                                transform: [
                                    { translateY: avatarTranslateY },
                                    { translateX: avatarTranslateX },
                                    { scale: avatarScale }
                                ]
                            }
                        ]}
                    >
                        <LinearGradient
                            colors={['#FF8A65', '#E8664A']}
                            style={styles.avatar}
                        >
                            <Text style={styles.avatarText}>JP</Text>
                        </LinearGradient>
                        <View style={styles.userInfo}>
                            <Text style={styles.userName}>John Pratama</Text>
                            <Text style={styles.userPhone}>+62 812-3456-7890</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={22} color="rgba(255,255,255,0.7)" />
                    </Animated.View>

                    {/* Verification Badge */}
                    <Animated.View style={[styles.badge, { opacity: badgeOpacity }]}>
                        <Ionicons name="shield-checkmark" size={16} color="#4CAF50" />
                        <Text style={styles.badgeText}>Akun Terverifikasi</Text>
                    </Animated.View>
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
        height: 160, // Set fixed height to control safe overlap
        zIndex: 10,
        paddingHorizontal: 20,
        paddingBottom: 24,
        overflow: 'hidden',
    },
    headerContentContainer: {
        zIndex: 1, // ensure elements sit above vectors
    },
    avatarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    avatarText: {
        fontSize: 20,
        fontWeight: '800',
        color: Colors.white,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.white,
        marginBottom: 3,
    },
    userPhone: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.75)',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    badgeText: {
        fontSize: 12,
        color: Colors.white,
        marginLeft: 6,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    menuContainer: {
        backgroundColor: Colors.white,
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        overflow: 'hidden',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    menuLabel: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textDark,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.white,
        marginHorizontal: 20,
        marginTop: 16,
        borderRadius: 14,
        paddingVertical: 14,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
    },
    logoutText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#EF5350',
        marginLeft: 8,
    },
    version: {
        textAlign: 'center',
        fontSize: 12,
        color: Colors.textGray,
        marginTop: 20,
    },
    // Pattern Overlays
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

export default ProfileScreen;
