import { useState } from 'react';
import {
    View, Text, TextInput,
    KeyboardAvoidingView, ScrollView, Platform, StyleSheet,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import PrimaryButton from '../components/PrimaryButton';
import { colors, fonts } from '../theme';

const validate = (email, password, confirm) => {
    const errors = [];

    if (!email.trim()) {
        errors.push('Имейлът е задължителен');
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
        errors.push('Въведи валиден имейл');
    }

    if (!password) {
        errors.push('Паролата е задължителна');
    } else {
        if (password.length < 6) {
            errors.push('Паролата трябва да е поне 6 символа');
        }
        if (!/\d/.test(password)) {
            errors.push('Паролата трябва да съдържа поне една цифра');
        }
    }

    if (confirm !== password) {
        errors.push('Паролите не съвпадат');
    }

    return errors;
};

export default function RegisterScreen() {
    const { register } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        const validationErrors = validate(email, password, confirm);
        setErrors(validationErrors);
        if (validationErrors.length > 0) {
            return;
        }

        setLoading(true);
        try {
            await register(email.trim(), password);
        } catch (err) {
            const message = err.response?.data?.msg === 'User already registered'
                ? 'Вече има профил с този имейл'
                : 'Регистрацията не успя. Опитай пак.';
            setErrors([message]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                <Text style={styles.label}>Имейл</Text>
                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                />

                <Text style={styles.label}>Парола</Text>
                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <Text style={styles.label}>Повтори паролата</Text>
                <TextInput
                    style={styles.input}
                    value={confirm}
                    onChangeText={setConfirm}
                    secureTextEntry
                />

                {errors.length > 0 && (
                    <View style={styles.errors}>
                        {errors.map((message) => (
                            <Text key={message} style={styles.error}>• {message}</Text>
                        ))}
                    </View>
                )}

                <PrimaryButton
                    title="Регистрация"
                    onPress={handleRegister}
                    loading={loading}
                    style={styles.button}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.surface,
    },
    content: {
        padding: 24,
    },
    label: {
        fontFamily: fonts.semibold,
        fontSize: 13,
        color: colors.ink,
        marginBottom: 6,
        marginTop: 12,
    },
    input: {
        height: 52,
        borderWidth: 1.5,
        borderColor: '#D4D4D8',
        borderRadius: 10,
        paddingHorizontal: 16,
        fontFamily: fonts.regular,
        fontSize: 16,
        color: colors.ink,
        backgroundColor: '#FAFAFA',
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