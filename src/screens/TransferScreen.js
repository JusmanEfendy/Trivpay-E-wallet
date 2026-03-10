import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';

const TransferScreen = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const [target, setTarget] = useState('');
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');

    const handleTransfer = () => {
        if (!target) {
            Alert.alert('Error', 'Masukkan nomor tujuan');
            return;
        }
        if (!amount || parseInt(amount.replace(/[^0-9]/g, '')) < 10000) {
            Alert.alert('Error', 'Minimal transfer adalah Rp 10.000');
            return;
        }

        Alert.alert(
            'Transfer Berhasil',
            `Simulasi: Transfer sebesar Rp ${amount} ke ${target} berhasil diproses!`,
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
                <Text style={styles.headerTitle}>Transfer</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
                <Text style={styles.label}>Tujuan Transfer</Text>
                <View style={styles.inputCard}>
                    <Ionicons name="person-outline" size={20} color={Colors.primary} style={styles.inputIcon} />
                    <TextInput
                        style={styles.textInput}
                        placeholder="Nomor HP atau Rekening"
                        keyboardType="phone-pad"
                        value={target}
                        onChangeText={setTarget}
                    />
                </View>

                <Text style={styles.label}>Nominal Transfer</Text>
                <View style={[styles.inputCard, styles.amountCard]}>
                    <Text style={styles.currencyPrefix}>Rp</Text>
                    <TextInput
                        style={styles.amountInput}
                        placeholder="0"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={formatRupiah}
                    />
                </View>

                <Text style={styles.label}>Catatan (Opsional)</Text>
                <View style={styles.inputCard}>
                    <Ionicons name="document-text-outline" size={20} color={Colors.textGray} style={styles.inputIcon} />
                    <TextInput
                        style={styles.textInput}
                        placeholder="Tulis pesan..."
                        value={note}
                        onChangeText={setNote}
                    />
                </View>
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
                <TouchableOpacity style={styles.confirmBtn} onPress={handleTransfer}>
                    <Text style={styles.confirmBtnText}>Kirim Transfer</Text>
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
        marginTop: 12,
    },
    inputCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 8,
    },
    inputIcon: {
        marginRight: 12,
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.textDark,
    },
    amountCard: {
        paddingVertical: 16,
        borderWidth: 2,
        borderColor: Colors.primary + '40',
        backgroundColor: Colors.primary + '05',
    },
    currencyPrefix: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.textDark,
        marginRight: 8,
    },
    amountInput: {
        flex: 1,
        fontSize: 32,
        fontWeight: '800',
        color: Colors.textDark,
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

export default TransferScreen;
