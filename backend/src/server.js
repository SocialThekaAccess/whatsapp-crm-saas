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

// On Vercel, this file is not the entry point (api/index.js is)
// This runs only in local/traditional server environments
const server = http.createServer(app);

initSocket(server);
initChatSocket();

startCampaignJob();
startFollowupJob();
startSubscriptionJob();
startReportJob();

const startServer = async () => {
  try {
    await connectDB();
    server.listen(env.PORT, () => {
      console.log(`✅ Server running on port ${env.PORT}`);
      console.log(`🚀 API: http://localhost:${env.PORT}/api`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT', () => server.close(() => process.exit(0)));
