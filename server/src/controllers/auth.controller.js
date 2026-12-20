import User from '../models/User.model.js';
import { generateToken, generateOTP, sendOTP, sendEmailOTP } from '../utils/auth.utils.js';

const OTP_EXPIRY_MS = (parseInt(process.env.OTP_EXPIRY_MINUTES) || 5) * 60 * 1000;

// ──────────────────────────────────────────────────────────────
// STEP 1: Request OTP (Mobile login)
// POST /api/auth/otp/request
// ──────────────────────────────────────────────────────────────
export const requestOTP = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
      return res.status(400).json({ success: false, message: 'Enter a valid 10-digit Indian mobile number.' });
    }

    let user = await User.findOne({ phone });
    if (!user) {
      // Auto-create account on first login
      user = new User({ phone, name: `User-${phone.slice(-4)}`, isVerified: false });
    }

    const otp = generateOTP();
    user.otp = {
      code: otp,
      expiresAt: new Date(Date.now() + OTP_EXPIRY_MS),
      attempts: 0
    };
    await user.save();
    await sendOTP(phone, otp);

    return res.json({
      success: true,
      message: 'OTP sent to your mobile number.',
      isNewUser: !user.isVerified,
      userId: user.userId
    });
  } catch (err) {
    console.error('[requestOTP]', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ──────────────────────────────────────────────────────────────
// STEP 2: Verify OTP
// POST /api/auth/otp/verify
// ──────────────────────────────────────────────────────────────
export const verifyOTP = async (req, res) => {
  try {
    const { phone, otp, name } = req.body;
    if (!phone || !otp) {
      return res.status(400).json({ success: false, message: 'Phone and OTP are required.' });
    }

    const user = await User.findOne({ phone }).select('+otp');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found. Request OTP first.' });
    }

    if (!user.otp?.code) {
      return res.status(400).json({ success: false, message: 'No OTP requested. Please request a new OTP.' });
    }

    if (user.otp.attempts >= 5) {
      return res.status(429).json({ success: false, message: 'Too many attempts. Request a new OTP.' });
    }

    if (new Date() > user.otp.expiresAt) {
      return res.status(400).json({ success: false, message: 'OTP expired. Request a new one.' });
    }

    if (user.otp.code !== otp) {
      user.otp.attempts += 1;
      await user.save();
      return res.status(400).json({ success: false, message: 'Invalid OTP.' });
    }

    // OTP valid — mark verified
    user.isVerified = true;
    if (name && !user.name.startsWith('User-')) user.name = name;
    else if (name) user.name = name;
    user.otp = undefined; // clear OTP
    await user.save();

    const token = generateToken(user._id, user.role);

    return res.json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        userId: user.userId,
        name: user.name,
        phone: user.phone,
        role: user.role,
        email: user.email
      }
    });
  } catch (err) {
    console.error('[verifyOTP]', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ──────────────────────────────────────────────────────────────
// STEP 1 (Email OTP): Request OTP via Brevo SMTP
// POST /api/auth/email-otp/request
// ──────────────────────────────────────────────────────────────
export const requestEmailOTP = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
    }

    let user = await User.findOne({ email });
    if (!user) {
      user = new User({
        email,
        name: email.split('@')[0] || 'Customer',
        isVerified: false
      });
    }

    const otp = generateOTP();
    user.otp = {
      code: otp,
      expiresAt: new Date(Date.now() + OTP_EXPIRY_MS),
      attempts: 0
    };
    await user.save();
    await sendEmailOTP(email, otp);

    return res.json({
      success: true,
      message: 'OTP sent to your email address.',
      isNewUser: !user.isVerified,
      userId: user.userId
    });
  } catch (err) {
    console.error('[requestEmailOTP]', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ──────────────────────────────────────────────────────────────
// STEP 2 (Email OTP): Verify OTP
// POST /api/auth/email-otp/verify
// ──────────────────────────────────────────────────────────────
export const verifyEmailOTP = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { otp, name } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ success: false, message: 'Email and OTP are required.' });
    }

    const user = await User.findOne({ email }).select('+otp +password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found. Request OTP first.' });
    }

    if (!user.otp?.code) {
      return res.status(400).json({ success: false, message: 'No OTP requested. Please request a new OTP.' });
    }

    if (user.otp.attempts >= 5) {
      return res.status(429).json({ success: false, message: 'Too many attempts. Request a new OTP.' });
    }

    if (new Date() > user.otp.expiresAt) {
      return res.status(400).json({ success: false, message: 'OTP expired. Request a new one.' });
    }

    if (user.otp.code !== otp) {
      user.otp.attempts += 1;
      await user.save();
      return res.status(400).json({ success: false, message: 'Invalid OTP.' });
    }

    const needsPassword = !user.password;
    user.isVerified = true;
    if (name && name.trim()) user.name = name.trim();
    user.otp = undefined;
    await user.save();

    const token = generateToken(user._id, user.role);
    return res.json({
      success: true,
      message: 'Login successful.',
      token,
      needsPassword,
      user: {
        userId: user.userId,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('[verifyEmailOTP]', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ──────────────────────────────────────────────────────────────
// Set Password after OTP Signup / Login
// POST /api/auth/set-password  (protected)
// ──────────────────────────────────────────────────────────────
export const setPassword = async (req, res) => {
  try {
    const { password } = req.body;
    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    const user = await User.findById(req.user._id).select('+password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    user.password = password;
    await user.save();

    return res.json({ success: true, message: 'Password saved successfully!' });
  } catch (err) {
    console.error('[setPassword]', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ──────────────────────────────────────────────────────────────
// Email + Password Login
// POST /api/auth/login
// ──────────────────────────────────────────────────────────────
export const emailLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !user.password) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: 'Account suspended.' });
    }

    const token = generateToken(user._id, user.role);
    return res.json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        userId: user.userId,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('[emailLogin]', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ──────────────────────────────────────────────────────────────
// Get current user profile
// GET /api/auth/me  (protected)
// ──────────────────────────────────────────────────────────────
export const getMe = async (req, res) => {
  return res.json({ success: true, user: req.user });
};

// ──────────────────────────────────────────────────────────────
// Update profile
// PATCH /api/auth/me  (protected)
// ──────────────────────────────────────────────────────────────
export const updateProfile = async (req, res) => {
  try {
    const { name, email, address } = req.body;
    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (email) user.email = email;
    if (address) user.address = { ...user.address, ...address };

    await user.save();
    return res.json({ success: true, message: 'Profile updated.', user });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
