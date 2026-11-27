const http = require('http');
const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/database');
const { initSocket } = require('./config/socket');
const { initChatSocket } = require('./sockets/chatSocket');
const { startCampaignJob } = require('./jobs/campaignJob');
const { startFollowupJob } = require('./jobs/followupJob');
const { startSubscriptionJob } = require('./jobs/subscriptionJob');
const { startReportJob } = require('./jobs/reportJob');

const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);
initChatSocket();

// Start cron jobs
startCampaignJob();
startFollowupJob();
startSubscriptionJob();
startReportJob();

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await connectDB();
    server.listen(env.PORT, () => {
      console.log(`✅ Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
      console.log(`🚀 API: http://localhost:${env.PORT}/api`);
      console.log(`💚 Health: http://localhost:${env.PORT}/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Closing server gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Closing server gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});
