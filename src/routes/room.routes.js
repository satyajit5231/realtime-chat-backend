const router = require('express').Router();
const { body } = require('express-validator');
const roomController = require('../controllers/room.controller');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');

router.get('/', authMiddleware, roomController.getAllRooms);
router.get('/:id', authMiddleware, roomController.getRoomById);
router.post('/',
  authMiddleware,
  [body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Room name must be 2-100 characters')],
  validate,
  roomController.createRoom
);

module.exports = router;
