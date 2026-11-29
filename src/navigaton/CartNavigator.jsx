import { createStackNavigator } from '@react-navigation/stack';
import CartScreen from '../screens/CartScreen';

const Stack = createStackNavigator();

export default function CartNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: "Количка" }} />
        </Stack.Navigator>
    );
}