import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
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

const ProfileScreen = () => {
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
                <View style={styles.avatarContainer}>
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
                </View>

                {/* Verification Badge */}
                <View style={styles.badge}>
                    <Ionicons name="shield-checkmark" size={16} color="#4CAF50" />
                    <Text style={styles.badgeText}>Akun Terverifikasi</Text>
                </View>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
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
});

export default ProfileScreen;
