/**
 * Integration Tests — Auth API Endpoints
 * Tests: OTP request, OTP verify, email login, /me
 */
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../index.js';
import User from '../../models/User.model.js';

process.env.OTP_MOCK = 'true';
process.env.JWT_SECRET = 'test_secret';
process.env.MONGO_URI = 'mongodb://localhost:27017/healthify-haat-test';

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  await User.deleteMany({ phone: /^99/ }); // clean up test users
  await mongoose.disconnect();
});

describe('POST /api/auth/otp/request', () => {
  test('returns 400 for invalid phone', async () => {
    const res = await request(app)
      .post('/api/auth/otp/request')
      .send({ phone: '12345' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('returns 200 and sends OTP for valid phone', async () => {
    const res = await request(app)
      .post('/api/auth/otp/request')
      .send({ phone: '9900000001' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.userId).toBeDefined();
  });
});

describe('POST /api/auth/otp/verify', () => {
  const testPhone = '9900000002';

  beforeEach(async () => {
    // Request OTP first
    await request(app).post('/api/auth/otp/request').send({ phone: testPhone });
  });

  test('returns 400 for wrong OTP', async () => {
    const res = await request(app)
      .post('/api/auth/otp/verify')
      .send({ phone: testPhone, otp: '000000' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('returns token for correct OTP (read from DB in mock mode)', async () => {
    const user = await User.findOne({ phone: testPhone }).select('+otp');
    const otp = user.otp.code;

    const res = await request(app)
      .post('/api/auth/otp/verify')
      .send({ phone: testPhone, otp, name: 'Test User' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.phone).toBe(testPhone);
    expect(res.body.user.role).toBe('customer');
  });
});

describe('POST /api/auth/login (email+password)', () => {
  beforeAll(async () => {
    const user = new User({
      name: 'Email User',
      phone: '9900000099',
      email: 'test@healthifyhaat.com',
      password: 'Test@123',
      role: 'customer',
      isVerified: true
    });
    await user.save();
  });

  test('returns 401 for wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@healthifyhaat.com', password: 'WrongPass' });
    expect(res.status).toBe(401);
  });

  test('returns token for correct credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@healthifyhaat.com', password: 'Test@123' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});

describe('GET /api/auth/me', () => {
  test('returns 401 without token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });

  test('returns user data with valid token', async () => {
    // Login first
    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@healthifyhaat.com', password: 'Test@123' });

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${login.body.token}`);
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('test@healthifyhaat.com');
  });
});
