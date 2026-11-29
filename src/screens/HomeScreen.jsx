import { useEffect, useState } from 'react';
import { View, Text, ScrollView, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { categoryApi, partApi } from '../api';
import CategoryCard from '../components/CategoryCard';
import PromoCard from '../components/PromoCard';
import { colors, fonts } from '../theme';

export default function HomeScreen({
    navigation
}) {
    const [categories, setCategories] = useState([]);
    const [promos, setPromos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        Promise.all([categoryApi.getAll(), partApi.getPromos()])
            .then(([categoriesData, promosData]) => {
                setCategories(categoriesData);
                setPromos(promosData);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            {loading && <ActivityIndicator color={colors.primary} />}
            {error && <Text style={styles.error}>{error}</Text>}

            {/* 2. Промоции: над категориите */}
            <Text style={styles.sectionTitle}>Промоции</Text>
            <FlatList
                data={promos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <PromoCard
                        part={item}
                        onPress={() => navigation.navigate('Details', { partId: item.id })}
                    />
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.promoList}
                style={styles.promos}
            />

            {/* 3. Категории: както преди */}
            <Text style={styles.sectionTitle}>Категории</Text>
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

    promos: {
        marginHorizontal: -20,
        marginBottom: 24,
    },
    promoList: {
        paddingHorizontal: 20,
        gap: 12,
    },
});