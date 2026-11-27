import api from './api';

const dashboardService = {
  getStats: (range = '30d') => api.get(`/dashboard/stats?range=${range}`).then(r => r.data),
  getChartData: (range = '7d') => api.get(`/dashboard/chart?range=${range}`).then(r => r.data),
  getRecentActivity: () => api.get('/dashboard/recent-activity').then(r => r.data),
  getCampaignPerformance: () => api.get('/dashboard/campaign-performance').then(r => r.data),
};

export default dashboardService;
