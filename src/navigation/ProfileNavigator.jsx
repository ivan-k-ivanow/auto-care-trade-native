import { createStackNavigator } from '@react-navigation/stack';
import ProfileScreen from '../screens/ProfileScreen';
import { headerOptions } from './headerOptions';

const Stack = createStackNavigator();

export default function ProfileNavigator() {
    return (
        <Stack.Navigator screenOptions={headerOptions}>
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: "Профил" }} />
        </Stack.Navigator>
    );
}