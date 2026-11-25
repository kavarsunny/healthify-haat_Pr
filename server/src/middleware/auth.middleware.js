import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';

/**
 * Verifies JWT and attaches user to req.user
 */
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Not authenticated. Please log in.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password -otp');
    if (!user || !user.isActive) {
      return res.status(401).json({ success: false, message: 'User no longer active.' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
  }
};

/**
 * Restricts access to superuser role only
 */
export const superuserOnly = (req, res, next) => {
  if (req.user?.role !== 'superuser') {
    return res.status(403).json({ success: false, message: 'Access denied. Superuser only.' });
  }
  next();
};

/**
 * Restricts access to customer role only
 */
export const customerOnly = (req, res, next) => {
  if (req.user?.role !== 'customer') {
    return res.status(403).json({ success: false, message: 'Access denied. Customers only.' });
  }
  next();
};
