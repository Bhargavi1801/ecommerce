import axios from 'axios';
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

export const fetchProducts = (params) => axios.get(`${API_BASE}/products`, { params });
export const createProduct = (data) => axios.post(`${API_BASE}/products`, data);
export const updateProduct = (id, data) => axios.put(`${API_BASE}/products/${id}`, data);
export const deleteProduct = (id) => axios.delete(`${API_BASE}/products/${id}`);
export const getAnalytics = () => axios.get(`${API_BASE}/analytics/price`);
