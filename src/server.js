require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const { sequelize } = require('./models');
const chatHandler = require('./socket/chatHandler');
const logger = require('./config/logger');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

// ── Socket.IO setup ───────────────────────────────────────────────────────
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || '*',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

chatHandler(io);

// ── Start server ──────────────────────────────────────────────────────────
const start = async () => {
  try {
    await sequelize.authenticate();
    logger.info('PostgreSQL connected');

    // Sync all models (creates tables if not exist)
    await sequelize.sync({ alter: true });
    logger.info('Database synced');

    server.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Environment: ${process.env.NODE_ENV}`);
    });
  } catch (err) {
    logger.error(`Startup error: ${err.message}`);
    process.exit(1);
  }
};

start();
