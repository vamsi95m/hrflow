import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const adminToken = localStorage.getItem('admin_token');
  const token = localStorage.getItem('token');
  const authToken = adminToken || token;
  
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register-tenant', data),
  login: (data) => api.post('/auth/login', data),
};

export const employeeAPI = {
  getAll: () => api.get('/employees'),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
};

export const attendanceAPI = {
  getAll: (params) => api.get('/attendance', { params }),
  create: (data) => api.post('/attendance', data),
  update: (id, data) => api.put(`/attendance/${id}`, data),
};

export const payrollAPI = {
  getAll: (params) => api.get('/payroll', { params }),
  generate: (data) => api.post('/payroll/generate', data),
  approve: (id) => api.put(`/payroll/${id}/approve`),
};

export const epfAPI = {
  getAll: (params) => api.get('/epf', { params }),
  generate: (data) => api.post('/epf/generate', data),
  approve: (id) => api.put(`/epf/${id}/approve`),
};

export const esiAPI = {
  getAll: (params) => api.get('/esi', { params }),
  generate: (data) => api.post('/esi/generate', data),
  approve: (id) => api.put(`/esi/${id}/approve`),
};

export const tenantAPI = {
  getProfile: () => api.get('/tenants/profile'),
  updateProfile: (data) => api.put('/tenants/profile', data),
  getDashboard: () => api.get('/tenants/dashboard'),
};

export const adminAPI = {
  login: (data) => api.post('/admin/login', data),
  getTenants: () => api.get('/admin/tenants'),
  getTenant: (id) => api.get(`/admin/tenants/${id}`),
  getAnalytics: () => api.get('/admin/analytics'),
  getTenantEmployees: (id) => api.get(`/admin/tenants/${id}/employees`),
  getTenantPayroll: (id, params) => api.get(`/admin/tenants/${id}/payroll`, { params }),
  deleteTenant: (id) => api.delete(`/admin/tenants/${id}`),
};

export default api;
