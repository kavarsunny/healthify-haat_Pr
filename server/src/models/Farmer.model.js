import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const farmerSchema = new mongoose.Schema(
  {
    farmerId: {
      type: String,
      default: () => `FRM-${uuidv4().slice(0, 8).toUpperCase()}`,
      unique: true,
      immutable: true
    },
    name: {
      type: String,
      required: [true, 'Farmer name is required'],
      trim: true
    },
    phone: {
      type: String,
      match: [/^[6-9]\d{9}$/, 'Invalid phone number']
    },
    village: String,
    district: String,
    state: String,
    farmingType: {
      type: String,
      enum: ['organic', 'natural', 'conventional'],
      default: 'natural'
    },
    bio: String,
    photo: String,
    certifications: [String],
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const Farmer = mongoose.model('Farmer', farmerSchema);
export default Farmer;
