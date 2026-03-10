import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';

const TopUpScreen = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const [amount, setAmount] = React.useState('');

    const handleTopUp = () => {
        if (!amount || parseInt(amount.replace(/[^0-9]/g, '')) < 10000) {
            Alert.alert('Error', 'Minimal top up adalah Rp 10.000');
            return;
        }

        Alert.alert(
            'Top Up Berhasil',
            `Simulasi: Top up sebesar Rp ${amount} berhasil diproses!`,
            [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
    };

    const formatRupiah = (text) => {
        const numberString = text.replace(/[^,\d]/g, '').toString();
        const split = numberString.split(',');
        const sisa = split[0].length % 3;
        let rupiah = split[0].substr(0, sisa);
        const ribuan = split[0].substr(sisa).match(/\d{3}/gi);

        if (ribuan) {
            const separator = sisa ? '.' : '';
            rupiah += separator + ribuan.join('.');
        }

        rupiah = split[1] !== undefined ? rupiah + ',' + split[1] : rupiah;
        setAmount(rupiah);
    };

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.white} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Top Up Saldo</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
                <Text style={styles.label}>Nominal Top Up</Text>
                <View style={styles.inputContainer}>
                    <Text style={styles.currencyPrefix}>Rp</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="0"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={formatRupiah}
                        placeholderTextColor={Colors.textGray}
                    />
                </View>

                <View style={styles.quickAmounts}>
                    {['50.000', '100.000', '250.000'].map((val) => (
                        <TouchableOpacity
                            key={val}
                            style={styles.quickAmountBtn}
                            onPress={() => setAmount(val)}
                        >
                            <Text style={styles.quickAmountText}>Rp {val}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>Metode Pembayaran</Text>
                <View style={styles.paymentMethod}>
                    <Ionicons name="card-outline" size={24} color={Colors.primary} />
                    <View style={styles.paymentInfo}>
                        <Text style={styles.paymentTitle}>BCA Virtual Account</Text>
                        <Text style={styles.paymentSubtitle}>Otomatis dicek (Simulasi)</Text>
                    </View>
                    <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />
                </View>

            </ScrollView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
                <TouchableOpacity style={styles.confirmBtn} onPress={handleTopUp}>
                    <Text style={styles.confirmBtnText}>Konfirmasi Top Up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.primary,
        paddingHorizontal: 20,
        paddingBottom: 16,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: '700',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textGray,
        marginBottom: 8,
        marginTop: 16,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: Colors.primary,
        paddingBottom: 8,
        marginBottom: 16,
    },
    currencyPrefix: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.textDark,
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 36,
        fontWeight: '800',
        color: Colors.textDark,
    },
    quickAmounts: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    quickAmountBtn: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: Colors.white,
    },
    quickAmountText: {
        color: Colors.textDark,
        fontWeight: '600',
    },
    paymentMethod: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.primary + '30',
    },
    paymentInfo: {
        flex: 1,
        marginLeft: 16,
    },
    paymentTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.textDark,
    },
    paymentSubtitle: {
        fontSize: 12,
        color: Colors.textGray,
        marginTop: 4,
    },
    footer: {
        padding: 20,
        backgroundColor: Colors.white,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    confirmBtn: {
        backgroundColor: Colors.primary,
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
    },
    confirmBtnText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: '700',
    },
});

export default TopUpScreen;
