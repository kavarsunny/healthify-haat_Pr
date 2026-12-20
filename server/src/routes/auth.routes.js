import { Router } from 'express';
import { requestOTP, verifyOTP, requestEmailOTP, verifyEmailOTP, setPassword, emailLogin, getMe, updateProfile } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import rateLimit from 'express-rate-limit';

const router = Router();

const otpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 min
  max: 15,
  skipFailedRequests: true,
  message: { success: false, message: 'Too many OTP requests. Try after 10 minutes.' }
});

// Mobile OTP flow
router.post('/otp/request', otpLimiter, requestOTP);
router.post('/otp/verify', verifyOTP);

// Email OTP flow (Brevo SMTP)
router.post('/email-otp/request', otpLimiter, requestEmailOTP);
router.post('/email-otp/verify', verifyEmailOTP);

// Email + Password login
router.post('/login', emailLogin);

// Protected
router.post('/set-password', protect, setPassword);
router.get('/me', protect, getMe);
router.patch('/me', protect, updateProfile);

export default router;
