import api from './api';

const chatService = {
  getConversations: (params = {}) => api.get('/chat/conversations', { params }).then(r => r.data),
  getMessages: (conversationId, params = {}) =>
    api.get(`/chat/conversations/${conversationId}/messages`, { params }).then(r => r.data),
  sendMessage: (conversationId, data) =>
    api.post(`/chat/conversations/${conversationId}/messages`, data).then(r => r.data),
  assignConversation: (conversationId, agentId) =>
    api.put(`/chat/conversations/${conversationId}/assign`, { agentId }).then(r => r.data),
  updateStatus: (conversationId, status) =>
    api.put(`/chat/conversations/${conversationId}/status`, { status }).then(r => r.data),
};

export default chatService;
