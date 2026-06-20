const router = require('express').Router();
const messageController = require('../controllers/message.controller');
const authMiddleware = require('../middleware/auth');

router.get('/room/:roomId', authMiddleware, messageController.getHistory);

module.exports = router;
