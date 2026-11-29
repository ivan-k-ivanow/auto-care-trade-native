import { createStackNavigator } from '@react-navigation/stack';
import TabNavigator from './TabNavigator';
import DetailsScreen from '../screens/DetailsScreen';

const Stack = createStackNavigator();

export default function RootNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Root" component={TabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Детайли' }} />
        </Stack.Navigator>
    );
}



//Database password: QUyjIbKzkIQwROQp