import { useState } from 'react';
import {
    View, Text, TextInput, Image, Pressable,
    KeyboardAvoidingView, ScrollView, Platform, StyleSheet,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import PrimaryButton from '../components/PrimaryButton';
import { colors, fonts } from '../theme';

export default function LoginScreen({ navigation }) {
    const { login } = useAuth();
    const insets = useSafeAreaInsets();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email.trim() || !password) {
            setError('Попълни имейл и парола');
            return;
        }

        setError('');
        setLoading(true);
        try {
            await login(email.trim(), password);
        } catch (err) {
            setError('Грешен имейл или парола');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <StatusBar style="light" />

            <ScrollView keyboardShouldPersistTaps="handled">
                <View style={[styles.header, { paddingTop: insets.top + 24 }]}>
                    <Image
                        source={require('../../assets/logo-white.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.content}>
                    <Text style={styles.title}>Вход</Text>
                    <Text style={styles.subtitle}>
                        Влез, за да поръчваш части и да следиш поръчките си.
                    </Text>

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

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <PrimaryButton
                        title="Вход"
                        onPress={handleLogin}
                        loading={loading}
                        style={styles.button}
                    />

                    <Pressable onPress={() => navigation.navigate('Register')} style={styles.link}>
                        <Text style={styles.linkText}>
                            Нямаш профил? <Text style={styles.linkBold}>Регистрирай се</Text>
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.surface,
    },
    header: {
        backgroundColor: colors.ink,
        paddingHorizontal: 24,
        paddingBottom: 28,
        borderBottomLeftRadius: 22,
        borderBottomRightRadius: 22,
    },
    logo: {
        width: 200,
        height: 50,
    },
    content: {
        padding: 24,
    },
    title: {
        fontFamily: fonts.heading,
        fontSize: 34,
        color: colors.ink,
        textTransform: 'uppercase',
    },
    subtitle: {
        fontFamily: fonts.regular,
        fontSize: 15,
        lineHeight: 22,
        color: colors.muted,
        marginTop: 6,
        marginBottom: 12,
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
    error: {
        fontFamily: fonts.semibold,
        fontSize: 14,
        color: colors.error,
        marginTop: 16,
    },
    button: {
        marginTop: 20,
    },
    link: {
        marginTop: 24,
        alignItems: 'center',
        padding: 8,
    },
    linkText: {
        fontFamily: fonts.regular,
        fontSize: 15,
        color: '#3F3F46',
    },
    linkBold: {
        fontFamily: fonts.bold,
        color: colors.ink,
        textDecorationLine: 'underline',
    },
});