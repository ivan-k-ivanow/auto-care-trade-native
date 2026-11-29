import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';
import { formatPrice } from '../utils/formatPrice';

export default function PromoCard({ part, onPress }) {
    const discount = part.old_price
        ? Math.round((1 - part.price / part.old_price) * 100)
        : null;

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
            <View style={styles.imageBox}>
                {part.image_url ? (
                    <Image source={{ uri: part.image_url }} style={styles.image} />
                ) : (
                    <Ionicons name="cog-outline" size={56} color={colors.ink} />
                )}
                {discount && (
                    <Text style={styles.badge}>−{discount}%</Text>
                )}
            </View>

            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={2}>{part.name}</Text>
                <Text style={styles.meta} numberOfLines={1}>{part.brand} · {part.car}</Text>
                <View style={styles.priceRow}>
                    <Text style={styles.price}>{formatPrice(part.price)}</Text>
                    {part.old_price && (
                        <Text style={styles.oldPrice}>{formatPrice(part.old_price)}</Text>
                    )}
                </View>
            </View>
        </Pressable>
    );
}


const styles = StyleSheet.create({
    card: {
        width: 200,
        backgroundColor: colors.surface,
        borderRadius: 14,
        overflow: 'hidden',
    },
    pressed: {
        opacity: 0.8,
    },
    imageBox: {
        height: 104,
        backgroundColor: colors.placeholder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    badge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: colors.primary,
        color: colors.ink,
        fontFamily: fonts.heading,
        fontSize: 14,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
        overflow: 'hidden',
    },
    info: {
        padding: 12,
        gap: 4,
    },
    name: {
        fontFamily: fonts.semibold,
        fontSize: 14,
        color: colors.ink,
    },
    meta: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.muted,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 8,
    },
    price: {
        fontFamily: fonts.bold,
        fontSize: 17,
        color: colors.ink,
    },
    oldPrice: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.muted,
        textDecorationLine: 'line-through',
    },
});