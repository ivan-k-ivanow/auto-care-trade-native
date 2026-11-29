import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { Text } from 'react-native';

export default function App() {
  return (
    <NavigationContainer>
      <Text>Autocaretrade test!</Text>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

