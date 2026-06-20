const { Message, User } = require('../models');

class MessageService {
  async saveMessage({ roomId, content, userId }) {
    const message = await Message.create({ roomId, content, userId });
    // Reload with author info
    return Message.findByPk(message.id, {
      include: [{ model: User, as: 'author', attributes: ['id', 'username'] }],
    });
  }

  async getHistory(roomId, limit = 50) {
    return Message.findAll({
      where: { roomId },
      include: [{ model: User, as: 'author', attributes: ['id', 'username'] }],
      order: [['created_at', 'DESC']],
      limit,
    }).then(msgs => msgs.reverse()); // Return oldest first
  }
}

module.exports = new MessageService();
