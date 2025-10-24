import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor to handle errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            localStorage.removeItem('userId');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    login: (credentials) => api.post('/auth/login', credentials),
    registerSchool: (data) => api.post('/auth/register/school', data),
    registerPsychologist: (data) => api.post('/auth/register/psychologist', data),
};

export const schoolsAPI = {
    getAll: () => api.get('/schools'),
    getById: (id) => api.get(`/schools/${id}`),
    create: (data) => api.post('/schools', data),
    update: (id, data) => api.put(`/schools/${id}`, data),
};

export const psychologistsAPI = {
    getAll: (params) => api.get('/psychologists', { params }),
    getById: (id) => api.get(`/psychologists/${id}`),
    create: (data) => api.post('/psychologists', data),
    update: (id, data) => api.put(`/psychologists/${id}`, data),
    getSpecializations: () => api.get('/psychologists/specializations'),
    getLocations: () => api.get('/psychologists/locations'),
};

export const requirementsAPI = {
    getAll: () => api.get('/requirements'),
    getById: (id) => api.get(`/requirements/${id}`),
    create: (data) => api.post('/requirements', data),
    update: (id, data) => api.put(`/requirements/${id}`, data),
    getBySchool: (schoolId) => api.get(`/requirements/school/${schoolId}`),
    search: (params) => api.get('/requirements/search', { params }),
};

export const appointmentsAPI = {
    getAll: () => api.get('/appointments'),
    getById: (id) => api.get(`/appointments/${id}`),
    create: (data) => api.post('/appointments', data),
    update: (id, data) => api.put(`/appointments/${id}`, data),
    updateStatus: (id, status) => api.put(`/appointments/${id}/status`, { status }),
    getBySchool: (schoolId) => api.get(`/appointments/school/${schoolId}`),
    getByPsychologist: (psychologistId) => api.get(`/appointments/psychologist/${psychologistId}`),
};

export const matchingAPI = {
    getPsychologists: (params) => api.get('/matching/psychologists', { params }),
    getRequirements: (params) => api.get('/matching/requirements', { params }),
    getRecommendations: (schoolId) => api.get(`/matching/recommendations/psychologists/${schoolId}`),
};
