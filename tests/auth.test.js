const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('POST /api/auth/register', () => {
  it('should register a new user and return JWT', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'testuser', email: 'test@example.com', password: 'SecurePass123!' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.message).toBe('User registered successfully');
  });

  it('should return 409 if email already registered', async () => {
    await request(app).post('/api/auth/register')
      .send({ username: 'user2', email: 'dup@example.com', password: 'Pass123!' });

    const res = await request(app).post('/api/auth/register')
      .send({ username: 'user3', email: 'dup@example.com', password: 'Pass123!' });

    expect(res.statusCode).toBe(409);
  });

  it('should return 400 for invalid email', async () => {
    const res = await request(app).post('/api/auth/register')
      .send({ username: 'user4', email: 'notanemail', password: 'Pass123!' });
    expect(res.statusCode).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  beforeAll(async () => {
    await request(app).post('/api/auth/register')
      .send({ username: 'loginuser', email: 'login@example.com', password: 'Pass123!' });
  });

  it('should login and return token', async () => {
    const res = await request(app).post('/api/auth/login')
      .send({ email: 'login@example.com', password: 'Pass123!' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should return 401 for wrong password', async () => {
    const res = await request(app).post('/api/auth/login')
      .send({ email: 'login@example.com', password: 'WrongPass!' });
    expect(res.statusCode).toBe(401);
  });

  it('should return 401 for non-existent email', async () => {
    const res = await request(app).post('/api/auth/login')
      .send({ email: 'ghost@example.com', password: 'Pass123!' });
    expect(res.statusCode).toBe(401);
  });
});
