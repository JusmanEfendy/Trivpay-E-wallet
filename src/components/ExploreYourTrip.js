import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '../constants/colors';

const tripServices = [
    { id: 1, name: 'Flight', icon: 'plane', family: 'FontAwesome5', color: Colors.flightBlue },
    { id: 2, name: 'Hotel', icon: 'bed', family: 'FontAwesome5', color: Colors.hotelLightBlue },
    { id: 3, name: 'Tour & Trip', icon: 'map-marked-alt', family: 'FontAwesome5', color: Colors.tourOrange },
    { id: 4, name: 'Car Rental', icon: 'car', family: 'FontAwesome5', color: Colors.carGreen },
];

const ServiceButton = ({ item }) => {
    const IconComponent = item.family === 'FontAwesome5' ? FontAwesome5 : Ionicons;

    return (
        <TouchableOpacity style={[styles.serviceBtn, { backgroundColor: item.color }]} activeOpacity={0.8}>
            <IconComponent name={item.icon} size={28} color={Colors.white} style={styles.serviceIcon} />
            <Text style={styles.serviceLabel}>{item.name}</Text>
        </TouchableOpacity>
    );
};

const ExploreYourTrip = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>Explore Your Trip!</Text>

            <View style={styles.cardContainer}>
                {/* Hero Image / Landscape Placeholder */}
                <View style={styles.heroContainer}>
                    <ImageBackground
                        source={{ uri: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000' }}
                        style={styles.heroImage}
                        imageStyle={{ borderRadius: 12 }}
                    >
                        <LinearGradient
                            colors={['transparent', 'rgba(0,0,0,0.6)']}
                            style={styles.heroGradient}
                        />
                    </ImageBackground>
                </View>

                {/* 4 Service Icons */}
                <View style={styles.servicesRow}>
                    {tripServices.map(service => (
                        <ServiceButton key={service.id} item={service} />
                    ))}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.primary,
        marginBottom: 12,
    },
    cardContainer: {
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 12,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    heroContainer: {
        height: 140,
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroGradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '50%',
        borderRadius: 12,
    },
    servicesRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 8,
    },
    serviceBtn: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 14,
        borderRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    serviceIcon: {
        marginBottom: 6,
    },
    serviceLabel: {
        color: Colors.white,
        fontSize: 11,
        fontWeight: '700',
        textAlign: 'center',
    },
});

export default ExploreYourTrip;
