import axios from 'axios';

const authApi = axios.create({
    baseURL: `${process.env.EXPO_PUBLIC_SUPABASE_URL}/auth/v1`,
    headers: {
        apikey: process.env.EXPO_PUBLIC_SUPABASE_KEY,
    }
});

export const register = async (email, password) => {
    const response = await authApi.post('/signup', {
        email,
        password
    });
    return response.data;
};

export const login = async (email, password) => {
    const response = await authApi.post('/token?grant_type=password', {
        email,
        password,
    });
    return response.data;
};

export const refresh = async (refreshToken) => {
    const response = await authApi.post('/token?grant_type=refresh_token', {
        refresh_token: refreshToken,
    });
    return response.data;
};

export default authApi;