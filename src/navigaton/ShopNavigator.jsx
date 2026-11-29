import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import CategoryScreen from '../screens/CategoryScreen';



const Stack = createStackNavigator();


export default function HomeNavigator() {

    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen
                name="Category"
                component={CategoryScreen}
                options={({ route }) => ({ title: route.params.categoryTitle })}
            />
            </Stack.Navigator>
    );
}