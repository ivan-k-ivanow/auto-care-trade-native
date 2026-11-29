import { View, Text, Button } from 'react-native';
import { useEffect, useState } from 'react';
import { categoryApi } from '../api';

export default function HomeScreen({
    navigation
}) {
    const [categories, setCategories] = useState([]);
    
        useEffect(() => {
            categoryApi.getAll()
                .then(setCategories)
                .catch((error) => console.log(error.message));
        }, []);


        return (
            <View>
                <Text>Home Screen</Text>
                {categories.map((category) => (
                    <Button
                        key={category.id}
                        title={category.title}
                        onPress={() => navigation.navigate('Category', { categoryId: category.id, categoryTitle: category.title })}
                    />
                ))}
            </View>
        );
    }