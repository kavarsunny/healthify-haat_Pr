import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const userSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      default: () => `USR-${uuidv4().slice(0, 8).toUpperCase()}`,
      unique: true,
      immutable: true
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name too long']
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      unique: true,
      match: [/^[6-9]\d{9}$/, 'Invalid Indian phone number']
    },
    email: {
      type: String,
      sparse: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email']
    },
    password: {
      type: String,
      minlength: 6,
      select: false // never return password in queries
    },
    role: {
      type: String,
      enum: ['customer', 'superuser'],
      default: 'customer'
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Boolean,
      default: true
    },
    // OTP fields
    otp: {
      code: String,
      expiresAt: Date,
      attempts: { type: Number, default: 0 }
    },
    // Cart reference
    cart: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: { type: Number, default: 1 }
      }
    ],
    // Wishlist reference (Flipkart style)
    wishlist: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }
    ],
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.password;
        delete ret.otp;
        delete ret.__v;
        return ret;
      }
    }
  }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function (candidatePwd) {
  return bcrypt.compare(candidatePwd, this.password);
};

// Indexes
userSchema.index({ userId: 1 });
userSchema.index({ phone: 1 });
userSchema.index({ email: 1 });

const User = mongoose.model('User', userSchema);
export default User;
