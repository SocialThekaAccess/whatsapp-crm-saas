const env = require('./env');

let io = null;

const initSocket = (httpServer) => {
  // Skip socket init on Vercel (serverless doesn't support persistent connections)
  if (process.env.VERCEL) {
    console.log('[Socket] Skipping Socket.IO init on Vercel serverless');
    return null;
  }

  const { Server } = require('socket.io');
  const jwt = require('jsonwebtoken');

  io = new Server(httpServer, {
    cors: {
      origin: [
        env.CLIENT_URL,
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:5173',
      ],
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Authentication error'));
    try {
      const decoded = jwt.verify(token, env.JWT_SECRET);
      socket.user = decoded;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    const { userId, workspaceId } = socket.user;
    socket.join(`workspace:${workspaceId}`);
    socket.join(`user:${userId}`);

    socket.on('join:conversation', (conversationId) => socket.join(`conversation:${conversationId}`));
    socket.on('leave:conversation', (conversationId) => socket.leave(`conversation:${conversationId}`));
    socket.on('disconnect', () => {});
  });

  return io;
};

const getIO = () => {
  if (!io) {
    // On Vercel, return a no-op object so emit calls don't crash
    return {
      to: () => ({ emit: () => {} }),
      emit: () => {},
    };
  }
  return io;
};

module.exports = { initSocket, getIO };
