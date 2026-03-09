import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import Colors from '../constants/colors';

const services = [
    { id: 1, name: 'PLN', icon: 'flash', iconType: 'ionicons', color: '#FFA726' },
    { id: 2, name: 'Pulsa', icon: 'phone-portrait-outline', iconType: 'ionicons', color: '#42A5F5' },
    { id: 3, name: 'Paket Data', icon: 'wifi', iconType: 'ionicons', color: '#66BB6A' },
    { id: 4, name: 'Air PDAM', icon: 'water', iconType: 'ionicons', color: '#29B6F6' },
    { id: 5, name: 'BPJS', icon: 'medkit', iconType: 'ionicons', color: '#EF5350' },
    { id: 6, name: 'Internet &\nTV', icon: 'tv-outline', iconType: 'ionicons', color: '#AB47BC' },
    { id: 7, name: 'Iuran\nLingkungan', icon: 'home', iconType: 'ionicons', color: '#8D6E63' },
    { id: 8, name: 'Lainnya', icon: 'grid', iconType: 'ionicons', color: Colors.primary },
];

const ServiceItem = ({ item }) => (
    <TouchableOpacity style={styles.serviceItem} activeOpacity={0.7}>
        <View style={[styles.serviceIcon, { backgroundColor: item.color + '18' }]}>
            <Ionicons name={item.icon} size={26} color={item.color} />
        </View>
        <Text style={styles.serviceLabel} numberOfLines={2}>{item.name}</Text>
    </TouchableOpacity>
);

const ServiceGrid = () => {
    return (
        <View style={styles.container}>
            <View style={styles.grid}>
                {services.map((service) => (
                    <ServiceItem key={service.id} item={service} />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        marginTop: 24,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    serviceItem: {
        width: '23%',
        alignItems: 'center',
        marginBottom: 20,
    },
    serviceIcon: {
        width: 56,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    serviceLabel: {
        fontSize: 11,
        color: Colors.textDark,
        textAlign: 'center',
        fontWeight: '500',
        lineHeight: 14,
    },
});

export default ServiceGrid;
