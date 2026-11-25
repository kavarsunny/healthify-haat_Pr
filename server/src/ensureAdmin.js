import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.model.js';
import { connectDB } from './config/db.js';

dotenv.config();

export const ensureAdmin = async () => {
  try {
    const adminPhone = process.env.ADMIN_PHONE || '9999999999';
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@healthifyhaat.com').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
    const adminName = process.env.ADMIN_NAME || 'Super Admin';

    let admin = await User.findOne({
      $or: [{ email: adminEmail }, { phone: adminPhone }]
    }).select('+password');

    if (!admin) {
      admin = new User({
        name: adminName,
        phone: adminPhone,
        email: adminEmail,
        password: adminPassword,
        role: 'superuser',
        isVerified: true,
        isActive: true
      });
      await admin.save();
      console.log(`👑 Super Admin created successfully: ${adminEmail}`);
    } else {
      let modified = false;
      if (admin.name !== adminName) { admin.name = adminName; modified = true; }
      if (admin.role !== 'superuser') { admin.role = 'superuser'; modified = true; }
      if (admin.email !== adminEmail) { admin.email = adminEmail; modified = true; }
      if (!admin.isVerified) { admin.isVerified = true; modified = true; }
      if (!admin.isActive) { admin.isActive = true; modified = true; }

      // Check if password matches or needs to be set
      let isMatch = false;
      if (admin.password) {
        try {
          isMatch = await admin.comparePassword(adminPassword);
        } catch {
          isMatch = false;
        }
      }

      if (!isMatch) {
        admin.password = adminPassword; // pre('save') hook will hash this!
        modified = true;
      }

      if (modified) {
        await admin.save();
        console.log(`👑 Super Admin credentials updated/synced: ${adminEmail}`);
      } else {
        console.log(`👑 Super Admin verified: ${adminEmail}`);
      }
    }
  } catch (err) {
    console.error('⚠️ [ensureAdmin] Error ensuring super admin:', err.message);
  }
};

// If run directly: node src/ensureAdmin.js
if (process.argv[1]?.includes('ensureAdmin')) {
  (async () => {
    await connectDB();
    await ensureAdmin();
    process.exit(0);
  })();
}
