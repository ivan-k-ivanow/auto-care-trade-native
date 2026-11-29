import api from './api';

export const getAll = async () => {
    const response = await api.get('/categories?order=title');
    return response.data;
};