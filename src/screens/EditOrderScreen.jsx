import { useState } from 'react';
import {
    View, Text, Pressable, Alert,
    KeyboardAvoidingView, ScrollView, Platform, StyleSheet,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { orderApi } from '../api';
import OrderForm from '../components/OrderForm';
import { colors, fonts } from '../theme';
import { formatPrice } from '../utils/formatPrice';

export default function EditOrderScreen({ route, navigation }) {
    const { order } = route.params;
    const { token } = useAuth();
    const [deleting, setDeleting] = useState(false);

    const handleSave = async (formData) => {
        await orderApi.update(order.id, formData, token);
        Alert.alert('Готово', 'Поръчката е обновена.');
        navigation.goBack();
    };

    const deleteOrder = async () => {
        setDeleting(true);
        try {
            await orderApi.remove(order.id, token);
            navigation.goBack();
        } catch (err) {
            Alert.alert('Грешка', 'Поръчката не можа да бъде отказана.');
            setDeleting(false);
        }
    };

    const confirmDelete = () => {
        Alert.alert(
            'Откажи поръчката?',
            'Това действие не може да бъде отменено.',
            [
                { text: 'Не', style: 'cancel' },
                { text: 'Да, откажи', style: 'destructive', onPress: deleteOrder },
            ],
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                <View style={styles.summary}>
                    <Text style={styles.name} numberOfLines={2}>{order.items[0]?.name}</Text>
                    <Text style={styles.price}>{formatPrice(order.total)}</Text>
                </View>

                <OrderForm
                    initialValues={order}
                    submitTitle="Запази промените"
                    onSubmit={handleSave}
                />

                <Pressable
                    onPress={confirmDelete}
                    disabled={deleting}
                    style={({ pressed }) => [styles.deleteButton, (pressed || deleting) && styles.pressed]}
                >
                    <Text style={styles.deleteText}>
                        {deleting ? 'Отказване…' : 'Откажи поръчката'}
                    </Text>
                </Pressable>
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
        paddingVertical: 12,
        paddingHorizontal: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    name: {
        flex: 1,
        fontFamily: fonts.semibold,
        fontSize: 14,
        color: colors.ink,
    },
    price: {
        fontFamily: fonts.bold,
        fontSize: 15,
        color: colors.ink,
    },
    deleteButton: {
        marginTop: 12,
        height: 48,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: colors.error,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pressed: {
        opacity: 0.6,
    },
    deleteText: {
        fontFamily: fonts.bold,
        fontSize: 15,
        color: colors.error,
    },
});