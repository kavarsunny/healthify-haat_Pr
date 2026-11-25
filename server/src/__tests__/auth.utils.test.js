/**
 * Unit Tests — Auth Utilities
 * Tests: generateOTP, generateToken, sendOTP (mock)
 */
import { generateOTP, generateToken, sendOTP } from '../utils/auth.utils.js';
import jwt from 'jsonwebtoken';

process.env.JWT_SECRET = 'test_secret';
process.env.JWT_EXPIRES_IN = '1h';
process.env.OTP_MOCK = 'true';

describe('generateOTP', () => {
  test('generates a 6-digit string', () => {
    const otp = generateOTP();
    expect(typeof otp).toBe('string');
    expect(otp).toHaveLength(6);
    expect(/^\d{6}$/.test(otp)).toBe(true);
  });

  test('generates different OTPs each time', () => {
    const otps = new Set(Array.from({ length: 20 }, () => generateOTP()));
    expect(otps.size).toBeGreaterThan(1);
  });
});

describe('generateToken', () => {
  test('returns a valid JWT string', () => {
    const token = generateToken('userId123', 'customer');
    expect(typeof token).toBe('string');
    const parts = token.split('.');
    expect(parts).toHaveLength(3);
  });

  test('JWT contains correct id and role', () => {
    const token = generateToken('userId123', 'superuser');
    const decoded = jwt.verify(token, 'test_secret');
    expect(decoded.id).toBe('userId123');
    expect(decoded.role).toBe('superuser');
  });
});

describe('sendOTP (mock mode)', () => {
  test('resolves with mock: true in mock mode', async () => {
    const result = await sendOTP('9876543210', '123456');
    expect(result.success).toBe(true);
    expect(result.mock).toBe(true);
  });
});
