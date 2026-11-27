import api from './api';

const reportService = {
  getSummary: (params = {}) => api.get('/reports/summary', { params }).then(r => r.data),
  getMessageChart: (days = 7) => api.get(`/reports/message-chart?days=${days}`).then(r => r.data),
};

export default reportService;
