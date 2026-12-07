import { View, Text, Image, Button, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { partApi } from '../api';
import PrimaryButton from '../components/PrimaryButton';
import { colors, fonts } from '../theme';
import { formatPrice } from '../utils/formatPrice';
import { useNavigation } from '@react-navigation/native'; 

export default function DetailsScreen({ route }) {
    const navigation = useNavigation();
    const [part, setPart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const insets = useSafeAreaInsets();

    const loadPart = () => {
        setLoading(true);
        partApi.getById(route.params.partId)
            .then((data) => {
                setPart(data);
                setError(null);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadPart();
    }, []);


    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#FF5C5B" />
            </View>
        );
    }

    if (error || !part) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>{error ?? 'Частта не е намерена'}</Text>
                <Button title="Опитай пак" onPress={loadPart} />
            </View>
        );
    }

    const discount = part.old_price
        ? Math.round((1 - part.price / part.old_price) * 100)
        : null;

    return (
        <View style={styles.screen}>
            <ScrollView>
                <View style={styles.imageBox}>
                    {part.image_url ? (
                        <Image source={{ uri: part.image_url }} style={styles.image} />
                    ) : (
                        <Ionicons name="cog-outline" size={120} color={colors.ink} />
                    )}
                    {discount && <Text style={styles.badge}>−{discount}% промоция</Text>}
                </View>

                <View style={styles.content}>
                    <Text style={styles.brand}>{part.brand}</Text>
                    <Text style={styles.name}>{part.name}</Text>

                    <View style={styles.priceRow}>
                        <Text style={styles.price}>{formatPrice(part.price)}</Text>
                        {part.old_price && (
                            <Text style={styles.oldPrice}>{formatPrice(part.old_price)}</Text>
                        )}
                    </View>

                    <View style={styles.infoBox}>
                        <Text style={styles.infoLabel}>Подходяща за</Text>
                        <Text style={styles.infoValue}>{part.car}</Text>
                    </View>

                    <Text style={styles.description}>{part.description}</Text>
                </View>
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 14 }]}>
                <PrimaryButton
                    title="Поръчай"
                    onPress={() => navigation.navigate('Checkout', { part })}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.surface,
    },
    imageBox: {
        height: 260,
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
        left: 20,
        bottom: 16,
        backgroundColor: colors.primary,
        color: colors.ink,
        fontFamily: fonts.heading,
        fontSize: 15,
        textTransform: 'uppercase',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
        overflow: 'hidden',
    },
    content: {
        padding: 20,
        gap: 12,
    },
    brand: {
        fontFamily: fonts.semibold,
        fontSize: 13,
        color: colors.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.6,
    },
    name: {
        fontFamily: fonts.heading,
        fontSize: 28,
        color: colors.ink,
        marginTop: -6,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 10,
    },
    price: {
        fontFamily: fonts.bold,
        fontSize: 26,
        color: colors.ink,
    },
    oldPrice: {
        fontFamily: fonts.regular,
        fontSize: 15,
        color: colors.muted,
        textDecorationLine: 'line-through',
    },
    infoBox: {
        backgroundColor: colors.background,
        borderRadius: 12,
        padding: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    infoLabel: {
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.muted,
    },
    infoValue: {
        fontFamily: fonts.semibold,
        fontSize: 14,
        color: colors.ink,
    },
    description: {
        fontFamily: fonts.regular,
        fontSize: 15,
        lineHeight: 22,
        color: '#3F3F46',
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingHorizontal: 20,
        paddingTop: 14,
        backgroundColor: colors.surface,
    },
});