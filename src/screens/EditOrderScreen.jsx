import { View, Text, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { colors, fonts } from '../theme';

export default function EditOrdersScreen() {
    const route = useRoute();
    const { order } = route.params;

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Редактиране на поръчка № {order.id}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
    },
    title: {
        fontFamily: fonts.heading,
        fontSize: 20,
        color: colors.ink,
    },
});