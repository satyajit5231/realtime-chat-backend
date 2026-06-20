const { Room, User } = require('../models');

class RoomService {
  async createRoom(name, description, userId) {
    const existing = await Room.findOne({ where: { name } });
    if (existing) {
      const err = new Error('Room name already exists');
      err.status = 409;
      throw err;
    }
    return Room.create({ name, description, createdBy: userId });
  }

  async getAllRooms() {
    return Room.findAll({
      include: [{ model: User, as: 'creator', attributes: ['id', 'username'] }],
      order: [['created_at', 'DESC']],
    });
  }

  async getRoomById(id) {
    const room = await Room.findByPk(id, {
      include: [{ model: User, as: 'creator', attributes: ['id', 'username'] }],
    });
    if (!room) {
      const err = new Error('Room not found');
      err.status = 404;
      throw err;
    }
    return room;
  }
}

module.exports = new RoomService();
