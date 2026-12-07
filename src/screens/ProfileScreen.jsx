import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts } from '../theme';

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const navigation = useNavigation();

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
                    onPress={() => navigation.navigate('Orders')}
                    style={({ pressed }) => [styles.row, styles.rowBorder, pressed && styles.pressed]}
                >
                    <Ionicons name="cube-outline" size={22} color={colors.ink} />
                    <Text style={styles.rowText}>Моите поръчки</Text>
                    <Ionicons name="chevron-forward" size={18} color={colors.muted} />
                </Pressable>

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
    rowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    rowText: {
        flex: 1,
        fontFamily: fonts.semibold,
        fontSize: 15,
        color: colors.ink,
    },
});