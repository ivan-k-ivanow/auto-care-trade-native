import { useState } from 'react';
import { View, Text, TextInput, Switch, Pressable, StyleSheet } from 'react-native';
import PrimaryButton from './PrimaryButton';
import { colors, fonts } from '../theme';

const COURIERS = [
    { value: 'econt', label: 'Еконт' },
    { value: 'speedy', label: 'Спиди' },
];

const validate = (name, phone, address) => {
    const errors = [];
    if (name.trim().length < 3) {
        errors.push('Името трябва да е поне 3 символа');
    }
    if (!/^0\d{9}$/.test(phone.replace(/\s/g, ''))) {
        errors.push('Телефонът трябва да е 10 цифри и да започва с 0');
    }
    if (address.trim().length < 5) {
        errors.push('Въведи офис или адрес (поне 5 символа)');
    }
    return errors;
};

export default function OrderForm({ initialValues = {}, submitTitle, onSubmit }) {
    const [name, setName] = useState(initialValues.name ?? '');
    const [phone, setPhone] = useState(initialValues.phone ?? '');
    const [address, setAddress] = useState(initialValues.address ?? '');
    const [courier, setCourier] = useState(initialValues.courier ?? 'econt');
    const [toOffice, setToOffice] = useState(initialValues.to_office ?? true);
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        const validationErrors = validate(name, phone, address);
        setErrors(validationErrors);
        if (validationErrors.length > 0) {
            return;
        }

        setLoading(true);
        try {
            await onSubmit({
                name: name.trim(),
                phone: phone.replace(/\s/g, ''),
                address: address.trim(),
                courier,
                to_office: toOffice,
            });
        } catch (err) {
            console.log('ORDER ERROR', err.response?.data ?? err.message);
            setErrors(['Нещо се обърка. Опитай пак.']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View>
            <Text style={styles.label}>Име и фамилия</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} />

            <Text style={styles.label}>Телефон</Text>
            <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />

            <Text style={styles.label}>Куриер</Text>
            <View style={styles.picker}>
                {COURIERS.map((option) => {
                    const selected = option.value === courier;
                    return (
                        <Pressable
                            key={option.value}
                            onPress={() => setCourier(option.value)}
                            style={[styles.option, selected && styles.optionSelected]}
                        >
                            <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                                {option.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>Доставка до офис</Text>
                <Switch
                    value={toOffice}
                    onValueChange={setToOffice}
                    trackColor={{ true: colors.primary, false: '#D4D4D8' }}
                    thumbColor={colors.surface}
                />
            </View>

            <Text style={styles.label}>{toOffice ? 'Офис на куриера' : 'Адрес'}</Text>
            <TextInput style={styles.input} value={address} onChangeText={setAddress} />

            {errors.length > 0 && (
                <View style={styles.errors}>
                    {errors.map((message) => (
                        <Text key={message} style={styles.error}>• {message}</Text>
                    ))}
                </View>
            )}

            <PrimaryButton
                title={submitTitle}
                onPress={handleSubmit}
                loading={loading}
                style={styles.button}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    label: {
        fontFamily: fonts.semibold,
        fontSize: 13,
        color: colors.ink,
        marginBottom: 6,
        marginTop: 14,
    },
    input: {
        height: 48,
        borderWidth: 1.5,
        borderColor: '#D4D4D8',
        borderRadius: 10,
        paddingHorizontal: 14,
        fontFamily: fonts.regular,
        fontSize: 15,
        color: colors.ink,
        backgroundColor: colors.surface,
    },
    picker: {
        flexDirection: 'row',
        gap: 8,
    },
    option: {
        flex: 1,
        height: 46,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: '#D4D4D8',
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },
    optionSelected: {
        backgroundColor: colors.ink,
        borderColor: colors.ink,
    },
    optionText: {
        fontFamily: fonts.semibold,
        fontSize: 15,
        color: colors.ink,
    },
    optionTextSelected: {
        color: colors.surface,
    },
    switchRow: {
        marginTop: 14,
        backgroundColor: colors.surface,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    switchLabel: {
        fontFamily: fonts.semibold,
        fontSize: 15,
        color: colors.ink,
    },
    errors: {
        marginTop: 16,
        gap: 4,
    },
    error: {
        fontFamily: fonts.semibold,
        fontSize: 14,
        color: colors.error,
    },
    button: {
        marginTop: 20,
    },
});