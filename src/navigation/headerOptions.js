import { Text } from 'react-native';
import { colors, fonts } from '../theme';

export const headerOptions = {
    headerStyle: {
        backgroundColor: colors.surface,
    },
    headerTintColor: colors.ink,
    headerTitleAlign: 'left',
    headerBackButtonDisplayMode: 'minimal',
    headerTitle: ({ children }) => (
        <Text
            style={{
                fontFamily: fonts.heading,
                fontSize: 22,
                color: colors.ink,
                textTransform: 'uppercase',
            }}
            numberOfLines={1}
        >
            {children}
        </Text>
    ),
};