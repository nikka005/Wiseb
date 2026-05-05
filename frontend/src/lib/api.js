import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

// Public client (no auth)
export const api = axios.create({ baseURL: API });

// Admin client with token interceptor
export const adminApi = axios.create({ baseURL: API });
adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('wise_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

adminApi.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401) {
      localStorage.removeItem('wise_admin_token');
      if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/admin/login')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(err);
  }
);

// Public endpoints
export const fetchSettings = () => api.get('/settings').then((r) => r.data);
export const fetchCurrencies = () => api.get('/currencies').then((r) => r.data);
export const fetchTransactions = () => api.get('/transactions').then((r) => r.data);

// Auth
export const login = (username, password) =>
  api.post('/admin/login', { username, password }).then((r) => r.data);
export const me = () => adminApi.get('/admin/me').then((r) => r.data);

// Admin endpoints
export const updateSettings = (payload) =>
  adminApi.put('/admin/settings', payload).then((r) => r.data);

export const createCurrency = (payload) =>
  adminApi.post('/admin/currencies', payload).then((r) => r.data);
export const updateCurrency = (id, payload) =>
  adminApi.put(`/admin/currencies/${id}`, payload).then((r) => r.data);
export const deleteCurrency = (id) =>
  adminApi.delete(`/admin/currencies/${id}`).then((r) => r.data);

export const createTransaction = (payload) =>
  adminApi.post('/admin/transactions', payload).then((r) => r.data);
export const updateTransaction = (id, payload) =>
  adminApi.put(`/admin/transactions/${id}`, payload).then((r) => r.data);
export const deleteTransaction = (id) =>
  adminApi.delete(`/admin/transactions/${id}`).then((r) => r.data);
