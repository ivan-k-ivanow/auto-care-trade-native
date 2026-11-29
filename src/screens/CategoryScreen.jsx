import { View, Text, Button, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { partApi } from '../api';

export default function CategoryScreen({
    route,
    navigation
}) {

    const { categoryId } = route.params;
    const [parts, setParts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadParts = () => {
        setLoading(true);
        partApi.getByCategory(categoryId)
            .then((data) => {
                setParts(data);
                setError(null);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadParts();
    }, []);


    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>Грешка: {error}</Text>
                <Button title="Опитай пак" onPress={loadParts} />
            </View>
        );
    }

    if (loading && parts.length === 0) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#FF5C5B" />
            </View>
        );
    }


    return (
        <FlatList
            data={parts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <Button
                    title={`${item.name} – ${item.price} €`}
                    onPress={() => navigation.navigate('Details', { partId: item.id })}
                />
            )}
            refreshing={loading}
            onRefresh={loadParts}
        />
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
});