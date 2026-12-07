import { createContext, useState, useEffect, useContext } from 'react';
import { authApi } from '../api';
import * as SecureStore from 'expo-secure-store';

const AuthContext = createContext(null);

const REFRESH_KEY = 'refresh_token';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const saveSession = async (session) => {
        setUser(session.user);
        setToken(session.access_token);
        await SecureStore.setItemAsync(REFRESH_KEY, session.refresh_token);
    };

    useEffect(() => {
        SecureStore.getItemAsync(REFRESH_KEY)
            .then((refreshToken) => {
                if (refreshToken) {
                    return authApi.refresh(refreshToken).then(saveSession);
                }
            })
            .catch(() => SecureStore.deleteItemAsync(REFRESH_KEY))
            .finally(() => setIsLoading(false));
    }, []);

    const login = async (email, password) => {
        const session = await authApi.login(email, password);
        await saveSession(session);
    };

    const register = async (email, password) => {
        const session = await authApi.register(email, password);
        await saveSession(session);
    };

    const logout = async () => {
        setUser(null);
        setToken(null);
        await SecureStore.deleteItemAsync(REFRESH_KEY);
    };

    return (
        <AuthContext.Provider value={{ user, token, isLoading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);