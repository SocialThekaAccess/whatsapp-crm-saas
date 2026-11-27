import api from './api';

const adminService = {
  getDashboard: () => api.get('/admin/dashboard').then(r => r.data),
  getUsers: (params = {}) => api.get('/admin/users', { params }).then(r => r.data),
  toggleUserStatus: (id) => api.patch(`/admin/users/${id}/toggle-status`).then(r => r.data),
  getPlans: () => api.get('/admin/plans').then(r => r.data),
  createPlan: (data) => api.post('/admin/plans', data).then(r => r.data),
  updatePlan: (id, data) => api.put(`/admin/plans/${id}`, data).then(r => r.data),
  getSubscriptions: () => api.get('/admin/subscriptions').then(r => r.data),
  getPayments: () => api.get('/admin/payments').then(r => r.data),
  getRevenue: () => api.get('/admin/revenue').then(r => r.data),
};

export default adminService;
