import api from './api';

const authHeader = (token) => ({
    headers: { Authorization: `Bearer ${token}` },
});

export const getMine = async (token) => {
    const response = await api.get('/orders?order=created_at.desc', authHeader(token));
    return response.data;
};

export const create = async (order, token) => {
    const response = await api.post('/orders', order, {
        headers: {
            Authorization: `Bearer ${token}`,
            Prefer: 'return=representation',
        },
    });
    return response.data[0];
};

export const update = async (id, changes, token) => {
    const response = await api.patch(`/orders?id=eq.${id}`, changes, {
        headers: {
            Authorization: `Bearer ${token}`,
            Prefer: 'return=representation',
        },
    });
    return response.data[0];
};

export const remove = async (id, token) => {
    await api.delete(`/orders?id=eq.${id}`, authHeader(token));
};