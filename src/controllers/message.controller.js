const messageService = require('../services/message.service');

exports.getHistory = async (req, res, next) => {
  try {
    const { roomId } = req.params;
    const limit = parseInt(req.query.limit) || 50;
    const messages = await messageService.getHistory(roomId, limit);
    res.json({ messages });
  } catch (err) { next(err); }
};
