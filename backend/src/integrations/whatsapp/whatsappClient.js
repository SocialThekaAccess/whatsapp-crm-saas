const axios = require('axios');

const BASE_URL = 'https://graph.facebook.com/v18.0';

/**
 * Low-level WhatsApp Cloud API client.
 * Higher-level logic lives in services/whatsappService.js.
 */
const whatsappClient = {
  post: async (phoneNumberId, accessToken, endpoint, payload) => {
    const res = await axios.post(
      `${BASE_URL}/${phoneNumberId}/${endpoint}`,
      payload,
      { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
    );
    return res.data;
  },

  get: async (accessToken, path) => {
    const res = await axios.get(`${BASE_URL}/${path}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return res.data;
  },
};

module.exports = whatsappClient;
