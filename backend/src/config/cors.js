const env = require('./env');

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    const allowedExact = [
      env.CLIENT_URL,
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:5173',
      'https://whatsapp-crm-saas-frontend.vercel.app',
      'https://whatsapp-crm-saas-frontend-9ra1.vercel.app',
    ].filter(Boolean);

    const isVercel = origin.endsWith('.vercel.app');
    const isAllowed = allowedExact.includes(origin);

    if (isVercel || isAllowed) {
      callback(null, true);
    } else {
      callback(new Error(`CORS: origin ${origin} not allowed`));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

module.exports = corsOptions;
