import { View, Text, Button, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import PartListItem from '../components/PartListItem';
import { useEffect, useState } from 'react';
import { partApi } from '../api';
import { colors, fonts } from '../theme';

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
            style={styles.list}
            contentContainerStyle={styles.listContent}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <PartListItem
                    part={item}
                    onPress={() => navigation.navigate('Details', { partId: item.id })}
                    onAdd={() => { }}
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
    list: {
        flex: 1,
        backgroundColor: colors.background,
    },
    listContent: {
        padding: 20,
        gap: 10,
    },
});