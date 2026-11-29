import { View, Text, Button } from 'react-native';

export default function HomeScreen({
    navigation
}) {
    return (
        <View>
            <Text>Home Screen</Text>
            <Button title="Go to Category" onPress={() => navigation.navigate('Category', { categoryId: 1, categoryTitle: 'Спирачки' })} />
        </View>
    );
}