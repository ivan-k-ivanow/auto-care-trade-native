import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ShopNavigator from './ShopNavigator';
import CartNavigator from './CartNavigator';
import ProfileNavigator from './ProfileNavigator';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: "#111111" }}>
            <Tab.Screen name="ShopTab" component={ShopNavigator} options={{ title: "Магазин", tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} /> }} />
            <Tab.Screen name="CartTab" component={CartNavigator} options={{ title: "Количка", tabBarIcon: ({ color, size }) => <Ionicons name="cart" color={color} size={size} /> }} />
            <Tab.Screen name="ProfileTab" component={ProfileNavigator} options={{ title: "Профил", tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} /> }} />
        </Tab.Navigator>
    );
}