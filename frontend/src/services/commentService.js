import api from './api';

export const getComments = (taskId) =>
    api.get(`/api/tasks/${taskId}/comments`).then(r => r.data);

export const createComment = (taskId, data) =>
    api.post(`/api/tasks/${taskId}/comments`, data).then(r => r.data);

export const deleteComment = (id) => api.delete(`/api/comments/${id}`);
