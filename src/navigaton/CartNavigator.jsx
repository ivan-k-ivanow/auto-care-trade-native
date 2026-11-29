import { createStackNavigator } from '@react-navigation/stack';
import CartScreen from '../screens/CartScreen';
import { headerOptions } from './headerOptions';

const Stack = createStackNavigator();

export default function CartNavigator() {
    return (
        <Stack.Navigator screenOptions={headerOptions}>
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: "Количка" }} />
        </Stack.Navigator>
    );
}