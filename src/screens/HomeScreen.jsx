import { useEffect, useState } from 'react';
import { View, Text, ScrollView, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { categoryApi, partApi } from '../api';
import CategoryCard from '../components/CategoryCard';
import PromoCard from '../components/PromoCard';
import { colors, fonts } from '../theme';
import { Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useIsFocused } from '@react-navigation/native';

export default function HomeScreen({
    navigation
}) {
    const [categories, setCategories] = useState([]);
    const [promos, setPromos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const insets = useSafeAreaInsets();
    const isFocused = useIsFocused();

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
            {isFocused && <StatusBar style="light" />}

            <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
                <Image
                    source={require('../../assets/logo-white.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Pressable
                    onPress={() => navigation.navigate('CartTab')}
                    style={styles.cartButton}
                    accessibilityLabel="Количка"
                >
                    <Ionicons name="cart-outline" size={26} color={colors.surface} />
                </Pressable>
            </View>

            <View style={styles.body}>
                {loading && <ActivityIndicator color={colors.primary} />}
                {error && <Text style={styles.error}>{error}</Text>}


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
        paddingBottom: 24,
    },
    header: {
        backgroundColor: colors.ink,
        paddingHorizontal: 20,
        paddingBottom: 20,
        borderBottomLeftRadius: 22,
        borderBottomRightRadius: 22,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    logo: {
        width: 150,
        height: 38,
    },
    cartButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    body: {
        padding: 20,
    },
    sectionTitle: {
        fontFamily: fonts.heading,
        fontSize: 22,
        color: colors.ink,
        textTransform: 'uppercase',
        marginBottom: 12,
    },
    promos: {
        marginHorizontal: -20,
        marginBottom: 24,
    },
    promoList: {
        paddingHorizontal: 20,
        gap: 12,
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