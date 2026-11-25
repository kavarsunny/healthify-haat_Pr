import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      default: () => `PRD-${uuidv4().slice(0, 8).toUpperCase()}`,
      unique: true,
      immutable: true
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true
    },
    description: {
      type: String,
      required: [true, 'Description is required']
    },
    shortDescription: String,
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'grains', 'pulses', 'spices', 'oils', 'dairy',
        'vegetables', 'fruits', 'dry-fruits', 'herbal', 'other'
      ]
    },
    price: {
      mrp: { type: Number, required: true, min: 0 },
      selling: { type: Number, required: true, min: 0 },
      unit: { type: String, default: 'kg', enum: ['kg', 'g', 'litre', 'ml', 'piece', 'dozen', 'packet'] }
    },
    images: [String],
    stock: {
      quantity: { type: Number, default: 0, min: 0 },
      unit: String
    },
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Farmer',
      required: [true, 'Farmer reference is required']
    },
    tags: [String],
    isOrganic: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 }
    },
    whatsappMessage: String // Pre-filled WhatsApp order message
  },
  {
    timestamps: true,
    toJSON: { virtuals: true }
  }
);

// Auto-generate slug from name
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim();
  }
  // Auto-generate WhatsApp message
  if (!this.whatsappMessage) {
    this.whatsappMessage = `I am interested in buying ${this.name} (ID: ${this.productId})!`;
  }
  next();
});

// Virtual: discount percentage
productSchema.virtual('discountPercent').get(function () {
  if (this.price.mrp > this.price.selling) {
    return Math.round(((this.price.mrp - this.price.selling) / this.price.mrp) * 100);
  }
  return 0;
});

productSchema.index({ category: 1 });
productSchema.index({ isActive: 1, isFeatured: 1 });
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

const Product = mongoose.model('Product', productSchema);
export default Product;
