const env = require('./env');

const corsOptions = {
  origin: (origin, callback) => {
    // Allow if no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true);

    const allowedExact = [
      env.CLIENT_URL,
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:5173',
    ].filter(Boolean);

    // Allow any vercel.app subdomain
    const isVercel = origin.endsWith('.vercel.app');
    // Allow exact matches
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
