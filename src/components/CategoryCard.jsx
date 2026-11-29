import { Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';

export default function CategoryCard({ title, icon, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
            <Ionicons name={icon || 'construct-outline'} size={32} color={colors.primary} />
            <Text style={styles.title} numberOfLines={1}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        flexBasis: '30%',
        flexGrow: 1,
        height: 92,
        backgroundColor: colors.surface,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingHorizontal: 6,
    },
    pressed: {
        opacity: 0.7,
    },
    title: {
        fontFamily: fonts.semibold,
        fontSize: 13,
        color: colors.ink,
    },
});