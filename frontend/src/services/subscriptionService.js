import api from './api';

const subscriptionService = {
  getPlans: () => api.get('/subscriptions/plans').then(r => r.data),
  getCurrent: () => api.get('/subscriptions/current').then(r => r.data),
  createOrder: (planId) => api.post('/subscriptions/order', { planId }).then(r => r.data),
  verifyPayment: (data) => api.post('/subscriptions/verify', data).then(r => r.data),
  cancel: () => api.post('/subscriptions/cancel').then(r => r.data),
  getInvoices: () => api.get('/subscriptions/invoices').then(r => r.data),
};

export default subscriptionService;
