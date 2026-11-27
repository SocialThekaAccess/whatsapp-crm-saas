const axios = require('axios');
const Workspace = require('../models/Workspace');

const BASE_URL = 'https://graph.facebook.com/v18.0';

const getConfig = async (workspaceId) => {
  const ws = await Workspace.findById(workspaceId);
  if (!ws?.whatsapp?.accessToken) throw new Error('WhatsApp not configured for this workspace');
  return ws.whatsapp;
};

const whatsappService = {
  sendMessage: async (workspaceId, to, body) => {
    const config = await getConfig(workspaceId);
    const res = await axios.post(
      `${BASE_URL}/${config.phoneNumberId}/messages`,
      { messaging_product: 'whatsapp', to, type: 'text', text: { body } },
      { headers: { Authorization: `Bearer ${config.accessToken}`, 'Content-Type': 'application/json' } }
    );
    return res.data;
  },

  sendTemplate: async (workspaceId, to, templateName, languageCode = 'en_US', components = []) => {
    const config = await getConfig(workspaceId);
    const res = await axios.post(
      `${BASE_URL}/${config.phoneNumberId}/messages`,
      { messaging_product: 'whatsapp', to, type: 'template', template: { name: templateName, language: { code: languageCode }, components } },
      { headers: { Authorization: `Bearer ${config.accessToken}` } }
    );
    return res.data;
  },

  markAsRead: async (workspaceId, messageId) => {
    const config = await getConfig(workspaceId);
    await axios.post(
      `${BASE_URL}/${config.phoneNumberId}/messages`,
      { messaging_product: 'whatsapp', status: 'read', message_id: messageId },
      { headers: { Authorization: `Bearer ${config.accessToken}` } }
    );
  },

  getMediaUrl: async (workspaceId, mediaId) => {
    const config = await getConfig(workspaceId);
    const res = await axios.get(`${BASE_URL}/${mediaId}`, { headers: { Authorization: `Bearer ${config.accessToken}` } });
    return res.data.url;
  },
};

module.exports = whatsappService;
