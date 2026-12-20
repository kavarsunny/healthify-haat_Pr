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
 * Send OTP via Brevo Transactional SMS API (or mock mode when configured)
 */
export const sendOTP = async (phone, otp) => {
  const brevoApiKey = process.env.BREVO_API_KEY?.trim();
  const brevoSender = (process.env.BREVO_SMS_SENDER || 'HealthifyHt').trim().slice(0, 11);
  const isMock = process.env.OTP_MOCK === 'true' || process.env.NODE_ENV === 'test';
  const isDemoPhone = phone === '9898767698';

  // Keep demo phone working in mock mode without consuming SMS credits
  if (isMock && (isDemoPhone || !brevoApiKey)) {
    console.log(`\n📱 [MOCK OTP] Phone: +91${phone}  OTP: ${otp}\n`);
    return { success: true, mock: true, provider: 'mock' };
  }

  if (!brevoApiKey) {
    throw new Error('Brevo SMS provider not configured. Add BREVO_API_KEY or set OTP_MOCK=true.');
  }

  const expiryMinutes = parseInt(process.env.OTP_EXPIRY_MINUTES, 10) || 5;
  const response = await fetch('https://api.brevo.com/v3/transactionalSMS/sms', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': brevoApiKey
    },
    body: JSON.stringify({
      sender: brevoSender,
      recipient: `+91${phone}`,
      content: `Your Healthify Haat login OTP is ${otp}. Valid for ${expiryMinutes} minutes. Do not share it with anyone.`,
      type: 'transactional'
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.message || `Brevo SMS failed (${response.status})`);
  }

  return { success: true, mock: false, provider: 'brevo', messageId: data?.messageId };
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
