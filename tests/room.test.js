const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

let token;

beforeAll(async () => {
  await sequelize.sync({ force: true });
  const res = await request(app).post('/api/auth/register')
    .send({ username: 'roomtester', email: 'room@example.com', password: 'Pass123!' });
  token = res.body.token;
});

afterAll(async () => { await sequelize.close(); });

describe('Room API', () => {
  it('should create a room', async () => {
    const res = await request(app).post('/api/rooms')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'general', description: 'General chat' });
    expect(res.statusCode).toBe(201);
    expect(res.body.room.name).toBe('general');
  });

  it('should get all rooms', async () => {
    const res = await request(app).get('/api/rooms')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.rooms)).toBe(true);
  });

  it('should return 401 without token', async () => {
    const res = await request(app).get('/api/rooms');
    expect(res.statusCode).toBe(401);
  });
});
