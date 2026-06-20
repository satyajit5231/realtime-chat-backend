const roomService = require('../services/room.service');

exports.createRoom = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const room = await roomService.createRoom(name, description, req.user.id);
    res.status(201).json({ message: 'Room created', room });
  } catch (err) { next(err); }
};

exports.getAllRooms = async (req, res, next) => {
  try {
    const rooms = await roomService.getAllRooms();
    res.json({ rooms });
  } catch (err) { next(err); }
};

exports.getRoomById = async (req, res, next) => {
  try {
    const room = await roomService.getRoomById(req.params.id);
    res.json({ room });
  } catch (err) { next(err); }
};
