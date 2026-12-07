import { createStackNavigator } from '@react-navigation/stack';
import TabNavigator from './TabNavigator';
import DetailsScreen from '../screens/DetailsScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import { headerOptions } from './headerOptions';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import { View, ActivityIndicator } from 'react-native';

const Stack = createStackNavigator();

export default function RootNavigator() {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <Stack.Navigator screenOptions={headerOptions}>
            {user ? (
                <>
                    <Stack.Screen name="MainTabs" component={TabNavigator} options={{ headerShown: false }} />
                    <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Детайли' }} />
                    <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Поръчка' }} />
                </>
            ) : (
                <Stack.Screen name="Auth" component={AuthNavigator} options={{ headerShown: false }} />
            )}
        </Stack.Navigator>
    );
}



