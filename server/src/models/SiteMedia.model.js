import mongoose from 'mongoose';

const siteMediaSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: [true, 'Media key is required'],
      unique: true,
      trim: true,
      lowercase: true
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    section: {
      type: String,
      enum: ['home', 'shop', 'about', 'contact', 'promo', 'product-banner'],
      default: 'shop'
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true
    },
    linkUrl: {
      type: String,
      trim: true
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const SiteMedia = mongoose.model('SiteMedia', siteMediaSchema);
export default SiteMedia;
