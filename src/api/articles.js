import api from './axios';

export const getFeed = (params) => api.get('/feed', { params });
export const getArticle = (id) => api.get(`/feed/${id}`);
export const createArticle = (data) => api.post('/articles', data);
export const getMyArticles = (page = 1, pageSize = 10) => api.get('/articles/me', { params: { page, pageSize } });
export const updateArticle = (id, data) => api.put(`/articles/${id}`, data);
export const deleteArticle = (id) => api.delete(`/articles/${id}`);
export const softDeleteArticle = (id) => api.delete(`/articles/${id}`, { params: { soft: true } });
export const getDashboard = (page = 1, pageSize = 10) => api.get('/author/dashboard', { params: { page, pageSize } });