const { getIO } = require('../config/socket');

const notificationService = {
  sendInApp: async (workspaceId, message, data = {}) => {
    try {
      const io = getIO();
      io.to(`workspace:${workspaceId}`).emit('notification', { message, data, timestamp: new Date() });
    } catch {
      // Socket may not be initialized in jobs/tests — fail silently
    }
  },

  sendToUser: async (userId, event, data = {}) => {
    try {
      const io = getIO();
      io.to(`user:${userId}`).emit(event, { ...data, timestamp: new Date() });
    } catch {
      // fail silently
    }
  },
};

module.exports = notificationService;
