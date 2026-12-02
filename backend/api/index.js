require('dotenv').config();

let app = null;
let dbConnected = false;

module.exports = async (req, res) => {
  // Handle CORS preflight immediately — before any crash can happen
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Connect DB once
    if (!dbConnected) {
      const connectDB = require('../src/config/database');
      await connectDB();
      dbConnected = true;
    }

    // Load app once
    if (!app) {
      app = require('../src/app');
    }

    return app(req, res);
  } catch (err) {
    console.error('[Serverless] Fatal error:', err.message, err.stack);
    return res.status(500).json({
      success: false,
      message: 'Server error: ' + err.message,
    });
  }
};
