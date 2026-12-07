import { View, Text, Pressable, StyleSheet, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts } from '../theme';
import { useEffect, useState } from 'react';
import { Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as SecureStore from 'expo-secure-store';

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const navigation = useNavigation();

    const [photo, setPhoto] = useState(null);
    const photoKey = `avatar_${user?.id}`;

    useEffect(() => {
        SecureStore.getItemAsync(photoKey).then(setPhoto);
    }, []);

    const savePhoto = async (result) => {
        if (result.canceled) return;
        const uri = result.assets[0].uri;
        setPhoto(uri);
        await SecureStore.setItemAsync(photoKey, uri);
    };

    const takePhoto = async () => {
        const { granted } = await ImagePicker.requestCameraPermissionsAsync();
        if (!granted) {
            Alert.alert('Няма достъп', 'Разреши достъп до камерата от настройките на телефона.');
            return;
        }
        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
        });
        savePhoto(result);
    };

    const pickPhoto = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
        });
        savePhoto(result);
    };

    const changePhoto = () => {
        Alert.alert('Снимка на профила', 'Откъде да вземем снимката?', [
            { text: 'Камера', onPress: takePhoto },
            { text: 'Галерия', onPress: pickPhoto },
            { text: 'Отказ', style: 'cancel' },
        ]);
    };

    return (
        <View style={styles.screen}>
            <View style={styles.top}>
                <View style={styles.avatarWrap}>
                    <View style={styles.avatar}>
                        {photo ? (
                            <Image source={{ uri: photo }} style={styles.avatarImage} />
                        ) : (
                            <Ionicons name="person" size={56} color={colors.muted} />
                        )}
                    </View>
                    <Pressable
                        onPress={changePhoto}
                        style={styles.cameraButton}
                        accessibilityLabel="Смени снимката"
                    >
                        <Ionicons name="camera" size={20} color={colors.ink} />
                    </Pressable>
                </View>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            <View style={styles.menu}>
                <Pressable
                    onPress={() => navigation.navigate('Orders')}
                    style={({ pressed }) => [styles.row, styles.rowBorder, pressed && styles.pressed]}
                >
                    <Ionicons name="cube-outline" size={22} color={colors.ink} />
                    <Text style={styles.rowText}>Моите поръчки</Text>
                    <Ionicons name="chevron-forward" size={18} color={colors.muted} />
                </Pressable>

                <Pressable
                    onPress={logout}
                    style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                >
                    <Ionicons name="log-out-outline" size={22} color={colors.error} />
                    <Text style={styles.logoutText}>Изход</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    top: {
        alignItems: 'center',
        gap: 14,
        paddingTop: 32,
        paddingBottom: 24,
    },
    avatar: {
        width: 112,
        height: 112,
        borderRadius: 56,
        backgroundColor: colors.placeholder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    email: {
        fontFamily: fonts.semibold,
        fontSize: 16,
        color: colors.ink,
    },
    menu: {
        marginHorizontal: 20,
        backgroundColor: colors.surface,
        borderRadius: 14,
        overflow: 'hidden',
    },
    row: {
        minHeight: 58,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    pressed: {
        backgroundColor: colors.background,
    },
    logoutText: {
        fontFamily: fonts.bold,
        fontSize: 15,
        color: colors.error,
    },
    rowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    rowText: {
        flex: 1,
        fontFamily: fonts.semibold,
        fontSize: 15,
        color: colors.ink,
    },
    avatarWrap: {
        width: 112,
        height: 112,
    },
    avatarImage: {
        width: '100%',
        height: '100%',
        borderRadius: 60,
    },
    cameraButton: {
        position: 'absolute',
        right: -2,
        bottom: -2,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.primary,
        borderWidth: 3,
        borderColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
});