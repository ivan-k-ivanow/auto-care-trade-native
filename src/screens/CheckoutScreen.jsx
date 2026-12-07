import { View, Text, Alert, KeyboardAvoidingView, ScrollView, Platform, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { orderApi } from '../api';
import OrderForm from '../components/OrderForm';
import { colors, fonts } from '../theme';
import { formatPrice } from '../utils/formatPrice';

export default function CheckoutScreen({ route, navigation }) {
    const { part } = route.params;
    const { token } = useAuth();

    const handleSubmit = async (formData) => {
        await orderApi.create(
            {
                ...formData,
                items: [{ part_id: part.id, name: part.name, price: part.price, qty: 1 }],
                total: part.price,
            },
            token,
        );

        Alert.alert('Поръчката е приета', 'Ще се свържем с теб за потвърждение.');
        navigation.navigate('MainTabs', { screen: 'ProfileTab', params: { screen: 'Orders' } });
    };

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                <View style={styles.summary}>
                    <View style={styles.imageBox}>
                        <Ionicons name="cog-outline" size={28} color={colors.ink} />
                    </View>
                    <View style={styles.summaryInfo}>
                        <Text style={styles.name} numberOfLines={2}>{part.name}</Text>
                        <Text style={styles.meta}>{part.brand} · {part.car}</Text>
                    </View>
                    <Text style={styles.price}>{formatPrice(part.price)}</Text>
                </View>

                <OrderForm submitTitle="Потвърди поръчката" onSubmit={handleSubmit} />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    summary: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    imageBox: {
        width: 52,
        height: 52,
        borderRadius: 8,
        backgroundColor: colors.placeholder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    summaryInfo: {
        flex: 1,
        gap: 2,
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
    price: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.ink,
    },
});