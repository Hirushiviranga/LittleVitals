import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// =================== AUTH ===================
export const authAPI = {
  adminLogin: (credentials) => api.post('/auth/admin/login', credentials),
  babyLogin: (credentials) => api.post('/auth/baby/login', credentials),
};

// =================== BABIES ===================
export const babyAPI = {
  getAll: () => api.get('/babies'),
  getById: (id) => api.get(`/babies/${id}`),
  create: (data) => api.post('/babies', data),
  update: (id, data) => api.put(`/babies/${id}`, data),
  delete: (id) => api.delete(`/babies/${id}`),
  search: (query) => api.get(`/babies/search/${query}`),
  getDashboard: (babyId) => api.get(`/babies/${babyId}/dashboard`),
  getBabyData: (babyId) => api.get(`/babies/${babyId}/data`),
};

// =================== CLINICAL DATA ===================
export const clinicalDataAPI = {
  create: (data) => api.post('/clinical-data', data),
  getByBaby: (babyId) => api.get(`/clinical-data/${babyId}`),
  getGrowthData: (babyId) => api.get(`/clinical-data/${babyId}/growth`),
  update: (id, data) => api.put(`/clinical-data/${id}`, data),
  delete: (id) => api.delete(`/clinical-data/${id}`),
};

// =================== MEDICAL RECORDS ===================
export const medicalRecordAPI = {
  create: (data) => api.post('/medical-records', data),
  getByBaby: (babyId) => api.get(`/medical-records/${babyId}`),
  update: (id, data) => api.put(`/medical-records/${id}`, data),
  delete: (id) => api.delete(`/medical-records/${id}`),
};

// =================== MEAL RECORDS ===================
export const mealRecordAPI = {
  create: (data) => api.post('/meal-records', data),
  getByBaby: (babyId) => api.get(`/meal-records/${babyId}`),
  update: (id, data) => api.put(`/meal-records/${id}`, data),
  delete: (id) => api.delete(`/meal-records/${id}`),
};

export default api;
