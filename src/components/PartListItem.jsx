import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';
import { formatPrice } from '../utils/formatPrice';

export default function PartListItem({ part, onPress, onAdd }) {
    return (
        <View style={styles.card}>
            <Pressable
                onPress={onPress}
                style={({ pressed }) => [styles.main, pressed && styles.pressed]}
            >
                <View style={styles.imageBox}>
                    {part.image_url ? (
                        <Image source={{ uri: part.image_url }} style={styles.image} />
                    ) : (
                        <Ionicons name="cog-outline" size={40} color={colors.ink} />
                    )}
                </View>
                <View style={styles.info}>
                    <Text style={styles.name} numberOfLines={2}>{part.name}</Text>
                    <Text style={styles.meta} numberOfLines={1}>{part.brand} · {part.car}</Text>
                    <Text style={styles.price}>{formatPrice(part.price)}</Text>
                </View>
            </Pressable>

            <Pressable
                onPress={onAdd}
                style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
                accessibilityLabel="Добави в количката"
            >
                <Ionicons name="add" size={22} color={colors.ink} />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: colors.surface,
        borderRadius: 14,
        padding: 10,
    },
    main: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    pressed: {
        opacity: 0.7,
    },
    imageBox: {
        width: 76,
        height: 76,
        borderRadius: 10,
        backgroundColor: colors.placeholder,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    info: {
        flex: 1,
        gap: 3,
    },
    name: {
        fontFamily: fonts.semibold,
        fontSize: 15,
        color: colors.ink,
    },
    meta: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.muted,
    },
    price: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.ink,
        marginTop: 2,
    },
    addButton: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
});