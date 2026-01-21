import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  },
  register: async (email, password, name) => {
    const { data } = await api.post('/auth/register', { email, password, name });
    return data;
  }
};

export const expenseService = {
  getExpenses: async (params = {}) => {
    const { data } = await api.get('/expenses', { params });
    return data;
  },
  getExpenseById: async (id) => {
    const { data } = await api.get(`/expenses/${id}`);
    return data;
  },
  createExpense: async (expense) => {
    const { data } = await api.post('/expenses', expense);
    return data;
  },
  deleteExpense: async (id) => {
    const { data } = await api.delete(`/expenses/${id}`);
    return data;
  },
  getTotalExpenses: async (category) => {
    const { data } = await api.get('/expenses/stats/total', {
      params: category ? { category } : {}
    });
    return data;
  }
};

export default api;