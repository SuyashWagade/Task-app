import api from './api';

export const getComments = (taskId) => api.get(`/tasks/${taskId}/comments`);
export const createComment = (taskId, data) => api.post(`/tasks/${taskId}/comments`, data);
export const deleteComment = (id) => api.delete(`/comments/${id}`);
