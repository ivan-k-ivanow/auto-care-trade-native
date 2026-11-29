import { View, Text, ActivityIndicator, Button, ScrollView, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';
import { partApi } from '../api';

export default function DetailsScreen({ route }) {
    const [part, setPart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.brand}>{part.brand}</Text>
            <Text style={styles.name}>{part.name}</Text>
            <Text style={styles.price}>{part.price} €</Text>
            {part.old_price && <Text style={styles.oldPrice}>{part.old_price} €</Text>}
            <Text>Подходяща за: {part.car}</Text>
            <Text style={styles.description}>{part.description}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: 24,
    },
    error: {
        color: '#B3261E',
        fontSize: 16,
        textAlign: 'center',
    },
    container: {
        padding: 20,
        gap: 8,
    },
    brand: {
        fontSize: 13,
        color: '#5F6368',
        textTransform: 'uppercase',
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
    },
    price: {
        fontSize: 22,
        fontWeight: '700',
    },
    oldPrice: {
        fontSize: 15,
        color: '#5F6368',
        textDecorationLine: 'line-through',
    },
    description: {
        fontSize: 15,
        lineHeight: 22,
        color: '#3F3F46',
        marginTop: 8,
    },
});