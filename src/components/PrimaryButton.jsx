import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, fonts } from '../theme';

export default function PrimaryButton({ title, onPress, disabled, loading, style }) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            style={({ pressed }) => [
                styles.button,
                pressed && styles.pressed,
                (disabled || loading) && styles.disabled,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={colors.ink} />
            ) : (
                <Text style={styles.text}>{title}</Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 54,
        borderRadius: 10,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    pressed: {
        opacity: 0.8,
    },
    disabled: {
        opacity: 0.5,
    },
    text: {
        fontFamily: fonts.heading,
        fontSize: 18,
        color: colors.ink,
        textTransform: 'uppercase',
        letterSpacing: 0.6,
    },
});