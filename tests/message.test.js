const request = require('supertest');
const app = require('../src/app');
const { sequelize, Message, Room, User } = require('../src/models');
const bcrypt = require('bcryptjs');

let token, roomId;

beforeAll(async () => {
  await sequelize.sync({ force: true });
  const res = await request(app).post('/api/auth/register')
    .send({ username: 'msgtester', email: 'msg@example.com', password: 'Pass123!' });
  token = res.body.token;

  const roomRes = await request(app).post('/api/rooms')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'test-room', description: 'Test' });
  roomId = roomRes.body.room.id;
});

afterAll(async () => { await sequelize.close(); });

describe('Message API', () => {
  it('should get message history for a room', async () => {
    const res = await request(app)
      .get(`/api/messages/room/${roomId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.messages)).toBe(true);
  });

  it('should return 401 without token', async () => {
    const res = await request(app).get(`/api/messages/room/${roomId}`);
    expect(res.statusCode).toBe(401);
  });
});
