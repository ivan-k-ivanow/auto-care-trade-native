import { useCallback, useState } from 'react';
import { View, Text, Pressable, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { orderApi } from '../api';
import { colors, fonts } from '../theme';
import { formatPrice } from '../utils/formatPrice';

export default function OrdersScreen({ navigation }) {
    const { token } = useAuth();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadOrders = () => {
        setLoading(true);
        orderApi.getMine(token)
            .then((data) => {
                setOrders(data);
                setError(null);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    useFocusEffect(
        useCallback(() => {
            loadOrders();
        }, [])
    );

    if (loading && orders.length === 0) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>{error}</Text>
                <Pressable onPress={loadOrders}>
                    <Text style={styles.retry}>Опитай пак</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <FlatList
            data={orders}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
                <Pressable
                    onPress={() => navigation.navigate('EditOrder', { order: item })}
                    style={({ pressed }) => [styles.card, pressed && styles.pressed]}
                >
                    <View style={styles.info}>
                        <View style={styles.titleRow}>
                            <Text style={styles.number}>№ {item.id}</Text>
                            {item.status === 'new' && <Text style={styles.badge}>Нова</Text>}
                        </View>
                        <Text style={styles.meta} numberOfLines={1}>
                            {item.items[0]?.name} · {new Date(item.created_at).toLocaleDateString('bg-BG')}
                        </Text>
                    </View>
                    <Text style={styles.total}>{formatPrice(item.total)}</Text>
                    <Ionicons name="chevron-forward" size={18} color={colors.muted} />
                </Pressable>
            )}
            ListEmptyComponent={<Text style={styles.empty}>Още нямаш поръчки</Text>}
            refreshing={loading}
            onRefresh={loadOrders}
            style={styles.list}
            contentContainerStyle={styles.listContent}
        />
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        backgroundColor: colors.background,
    },
    error: {
        fontFamily: fonts.regular,
        color: colors.error,
    },
    retry: {
        fontFamily: fonts.bold,
        color: colors.ink,
        textDecorationLine: 'underline',
    },
    list: {
        flex: 1,
        backgroundColor: colors.background,
    },
    listContent: {
        padding: 20,
        gap: 10,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 14,
        paddingVertical: 14,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    pressed: {
        opacity: 0.7,
    },
    info: {
        flex: 1,
        gap: 4,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    number: {
        fontFamily: fonts.heading,
        fontSize: 19,
        color: colors.ink,
    },
    badge: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: '#8A1C1B',
        backgroundColor: '#FFE1E0',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 12,
        overflow: 'hidden',
    },
    meta: {
        fontFamily: fonts.regular,
        fontSize: 13,
        color: colors.muted,
    },
    total: {
        fontFamily: fonts.bold,
        fontSize: 17,
        color: colors.ink,
    },
    empty: {
        fontFamily: fonts.regular,
        fontSize: 15,
        color: colors.muted,
        textAlign: 'center',
        marginTop: 40,
    },
});