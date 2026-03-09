import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const loginUser = (data) => api.post('/auth/login', data);
export const registerUser = (data) => api.post('/auth/register', data);
export const getBiodataList = () => api.get('/biodata');
export const saveBiodata = (data) => api.post('/biodata', data);
export const deleteBiodata = (id) => api.delete(`/biodata/${id}`);

export default api;
