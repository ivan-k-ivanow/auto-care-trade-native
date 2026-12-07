import { createStackNavigator } from '@react-navigation/stack';
import ProfileScreen from '../screens/ProfileScreen';
import { headerOptions } from './headerOptions';
import OrdersScreen from '../screens/OrdersScreen';
import EditOrderScreen from '../screens/EditOrderScreen';

const Stack = createStackNavigator();

export default function ProfileNavigator() {
    return (
        <Stack.Navigator screenOptions={headerOptions}>
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: "Профил" }} />
            <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: 'Моите поръчки' }} />
            <Stack.Screen
                name="EditOrder"
                component={EditOrderScreen}
                options={({ route }) => ({ title: `Поръчка № ${route.params.order.id}` })}
            />
        </Stack.Navigator>
    );
}