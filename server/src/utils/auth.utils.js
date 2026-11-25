import jwt from 'jsonwebtoken';

/**
 * Generate a signed JWT for a given user id and role
 */
export const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET || 'fallback_secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

/**
 * Generate a random 6-digit OTP string
 */
export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Send OTP — in MOCK mode logs to console; swap this fn to call an SMS gateway
 */
export const sendOTP = async (phone, otp) => {
  const isMock = process.env.OTP_MOCK === 'true' || process.env.NODE_ENV === 'test';
  if (isMock) {
    console.log(`\n📱 [MOCK OTP] Phone: +91${phone}  OTP: ${otp}\n`);
    return { success: true, mock: true };
  }
  // TODO: Replace with Twilio / MSG91 / Fast2SMS integration
  // Example Twilio:
  // await twilioClient.messages.create({ body: `Your Healthify Haat OTP is: ${otp}`, from: FROM_NUMBER, to: `+91${phone}` });
  throw new Error('SMS provider not configured. Set OTP_MOCK=true in .env for development.');
};

/**
 * Format a success JSON response
 */
export const successResponse = (res, data = {}, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({ success: true, message, ...data });
};

/**
 * Format an error JSON response
 */
export const errorResponse = (res, message = 'Error', statusCode = 400) => {
  return res.status(statusCode).json({ success: false, message });
};
