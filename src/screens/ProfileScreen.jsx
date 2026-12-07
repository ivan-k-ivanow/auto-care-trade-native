import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { colors, fonts } from '../theme';

export default function ProfileScreen() {
    const { user, logout } = useAuth();

    return (
        <View style={styles.screen}>
            <View style={styles.top}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={56} color={colors.muted} />
                </View>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            <View style={styles.menu}>
                <Pressable
                    onPress={logout}
                    style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                >
                    <Ionicons name="log-out-outline" size={22} color={colors.error} />
                    <Text style={styles.logoutText}>Изход</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    top: {
        alignItems: 'center',
        gap: 14,
        paddingTop: 32,
        paddingBottom: 24,
    },
    avatar: {
        width: 112,
        height: 112,
        borderRadius: 56,
        backgroundColor: colors.placeholder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    email: {
        fontFamily: fonts.semibold,
        fontSize: 16,
        color: colors.ink,
    },
    menu: {
        marginHorizontal: 20,
        backgroundColor: colors.surface,
        borderRadius: 14,
        overflow: 'hidden',
    },
    row: {
        minHeight: 58,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    pressed: {
        backgroundColor: colors.background,
    },
    logoutText: {
        fontFamily: fonts.bold,
        fontSize: 15,
        color: colors.error,
    },
});