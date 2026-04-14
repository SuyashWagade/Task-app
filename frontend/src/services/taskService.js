import api from './api';

export const getTasks = (params = {}) =>
    api.get('/api/tasks', { params }).then(r => r.data);

export const getTask = (id) => api.get(`/api/tasks/${id}`).then(r => r.data);

export const createTask = (data) => api.post('/api/tasks', data).then(r => r.data);

export const updateTask = (id, data) => api.put(`/api/tasks/${id}`, data).then(r => r.data);

export const deleteTask = (id) => api.delete(`/api/tasks/${id}`);
