const jwt = require('jsonwebtoken');
const messageService = require('../services/message.service');
const logger = require('../config/logger');

module.exports = (io) => {
  // ── JWT auth middleware for every socket connection ──────────────────────
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error('Authentication token required'));
    try {
      socket.user = jwt.verify(token, process.env.JWT_SECRET);
      next();
    } catch (err) {
      next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket) => {
    logger.info(`User connected: ${socket.user.username} (${socket.id})`);

    // ── Join a room ──────────────────────────────────────────────────────
    socket.on('join_room', async (roomId) => {
      socket.join(roomId);
      logger.info(`${socket.user.username} joined room ${roomId}`);

      // Send last 50 messages as history
      try {
        const history = await messageService.getHistory(roomId, 50);
        socket.emit('message_history', history);
      } catch (err) {
        socket.emit('error', { message: 'Could not load message history' });
      }

      // Notify others in room
      socket.to(roomId).emit('user_joined', {
        user: socket.user.username,
        timestamp: new Date(),
      });
    });

    // ── Leave a room ─────────────────────────────────────────────────────
    socket.on('leave_room', (roomId) => {
      socket.leave(roomId);
      socket.to(roomId).emit('user_left', {
        user: socket.user.username,
        timestamp: new Date(),
      });
      logger.info(`${socket.user.username} left room ${roomId}`);
    });

    // ── Send a message ───────────────────────────────────────────────────
    socket.on('send_message', async (data) => {
      const { roomId, content } = data;
      if (!content || !content.trim()) return;

      try {
        const message = await messageService.saveMessage({
          roomId,
          content: content.trim(),
          userId: socket.user.id,
        });
        // Broadcast to everyone in room including sender
        io.to(roomId).emit('receive_message', message);
      } catch (err) {
        logger.error(`Message save error: ${err.message}`);
        socket.emit('error', { message: 'Message could not be sent' });
      }
    });

    // ── Typing indicator ─────────────────────────────────────────────────
    socket.on('typing', (roomId) => {
      socket.to(roomId).emit('user_typing', { user: socket.user.username });
    });

    socket.on('stop_typing', (roomId) => {
      socket.to(roomId).emit('user_stop_typing', { user: socket.user.username });
    });

    // ── Disconnect ───────────────────────────────────────────────────────
    socket.on('disconnect', () => {
      logger.info(`User disconnected: ${socket.user.username} (${socket.id})`);
    });
  });
};
