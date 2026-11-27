// Vercel Serverless Entry Point
require('dotenv').config();

const app = require('../src/app');
const connectDB = require('../src/config/database');

let dbConnected = false;

module.exports = async (req, res) => {
  if (!dbConnected) {
    try {
      await connectDB();
      dbConnected = true;
    } catch (err) {
      console.error('DB connection failed:', err.message);
      return res.status(500).json({ success: false, message: 'Database connection failed' });
    }
  }
  return app(req, res);
};
