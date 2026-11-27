/**
 * Chat-specific socket event handlers.
 * Called after initSocket() sets up the connection in config/socket.js.
 */
const { getIO } = require('../config/socket');

const registerChatHandlers = (socket) => {
  // Agent is viewing a conversation
  socket.on('conversation:view', ({ conversationId }) => {
    socket.join(`conversation:${conversationId}`);
  });

  socket.on('conversation:leave', ({ conversationId }) => {
    socket.leave(`conversation:${conversationId}`);
  });

  // Typing indicator
  socket.on('typing:start', ({ conversationId }) => {
    socket.to(`conversation:${conversationId}`).emit('typing:start', { userId: socket.user.userId });
  });

  socket.on('typing:stop', ({ conversationId }) => {
    socket.to(`conversation:${conversationId}`).emit('typing:stop', { userId: socket.user.userId });
  });
};

const initChatSocket = () => {
  const io = getIO();
  io.on('connection', (socket) => {
    registerChatHandlers(socket);
  });
};

module.exports = { initChatSocket };
