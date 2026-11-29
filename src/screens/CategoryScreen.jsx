import { View, Text, Button } from 'react-native';

export default function CategoryScreen({
    route,
    navigation
}) {
    return (
        <View>
            <Text>Category Screen</Text>
            <Text>Category ID: {route.params.categoryId}</Text>
            <Text>Category Title: {route.params.categoryTitle}</Text>
            <Button title="Go to Details" onPress={() => navigation.navigate('Details', { partId: 7 })} />
        </View>
    );
}