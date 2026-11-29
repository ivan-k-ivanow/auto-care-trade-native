import { View, Text, Button, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { categoryApi } from '../api';
import CategoryCard from '../components/CategoryCard';
import { colors, fonts } from '../theme';

export default function HomeScreen({
    navigation
}) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        categoryApi.getAll()
            .then(setCategories)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Text style={styles.sectionTitle}>Категории</Text>

            {loading && <ActivityIndicator color={colors.primary} />}
            {error && <Text style={styles.error}>{error}</Text>}

            <View style={styles.grid}>
                {categories.map((category) => (
                    <CategoryCard
                        key={category.id}
                        title={category.title}
                        icon={category.icon}
                        onPress={() => navigation.navigate('Category', {
                            categoryId: category.id,
                            categoryTitle: category.title,
                        })}
                    />
                ))}
            </View>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 20,
    },
    sectionTitle: {
        fontFamily: fonts.heading,
        fontSize: 22,
        color: colors.ink,
        textTransform: 'uppercase',
        marginBottom: 12,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    error: {
        fontFamily: fonts.regular,
        color: colors.error,
    },
});