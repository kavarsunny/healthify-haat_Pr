import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';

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
 * Send OTP via Brevo SMTP (smtp-relay.brevo.com:587)
 */
export const sendEmailOTP = async (email, otp) => {
  const smtpHost = (process.env.SMTP_HOST || 'smtp-relay.brevo.com').trim();
  const smtpPort = parseInt(process.env.SMTP_PORT, 10) || 587;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const fromEmail = (process.env.SMTP_FROM_EMAIL || 'noreply@healthifyhaat.com').trim();
  const fromName = (process.env.SMTP_FROM_NAME || 'Healthify Haat').trim();
  const isMock = process.env.OTP_MOCK === 'true' || process.env.NODE_ENV === 'test';

  if ((!smtpUser || !smtpPass) && isMock) {
    console.log(`\n📧 [MOCK EMAIL OTP] Email: ${email}  OTP: ${otp}\n`);
    return { success: true, mock: true, provider: 'mock' };
  }

  if (!smtpUser || !smtpPass) {
    throw new Error('Brevo SMTP not configured. Add SMTP_USER and SMTP_PASS in server/.env.');
  }

  const expiryMinutes = parseInt(process.env.OTP_EXPIRY_MINUTES, 10) || 5;
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  const info = await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: email,
    subject: `${otp} is your Healthify Haat login OTP`,
    text: `Your Healthify Haat login OTP is ${otp}. Valid for ${expiryMinutes} minutes. Do not share it with anyone.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px;">
        <h2 style="color: #166534; margin: 0 0 12px;">Healthify Haat</h2>
        <p style="color: #374151; font-size: 15px;">Use the OTP below to log in to your account:</p>
        <div style="background: #f0fdf4; border: 1px dashed #16a34a; border-radius: 8px; padding: 16px; text-align: center; margin: 20px 0;">
          <span style="font-size: 28px; font-weight: 700; letter-spacing: 6px; color: #14532d;">${otp}</span>
        </div>
        <p style="color: #6b7280; font-size: 13px; margin: 0;">This OTP is valid for ${expiryMinutes} minutes. Do not share it with anyone.</p>
      </div>
    `
  });

  return { success: true, mock: false, provider: 'brevo-smtp', messageId: info.messageId };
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
