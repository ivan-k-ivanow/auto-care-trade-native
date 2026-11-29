import api from './api';

export const getAll = async () => {
    const response = await api.get('/parts');
    return response.data;
};

export const getPromos = async () => {
    const response = await api.get('/parts?is_promo=eq.true');
    return response.data;
};

export const getByCategory = async (categoryId) => {
    const response = await api.get(`/parts?category_id=eq.${categoryId}`);
    return response.data;
};

export const getById = async (id) => {
    const response = await api.get(`/parts?id=eq.${id}`);
    return response.data[0];
};