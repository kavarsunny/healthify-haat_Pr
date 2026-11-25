/**
 * Seed Script — creates superuser + sample farmers + sample products
 * Run: npm run seed
 */
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from './models/User.model.js';
import Farmer from './models/Farmer.model.js';
import Product from './models/Product.model.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/healthify-haat';

const farmers = [
  {
    name: 'Rameshbhai Patel',
    phone: '9876543210',
    village: 'Karsanpur',
    district: 'Anand',
    state: 'Gujarat',
    farmingType: 'organic',
    bio: 'Third-generation organic farmer practicing zero-chemical farming for over 20 years.',
    certifications: ['PGS-India Organic']
  },
  {
    name: 'Savitaben Chauhan',
    phone: '9876543211',
    village: 'Paliyad',
    district: 'Bhavnagar',
    state: 'Gujarat',
    farmingType: 'natural',
    bio: 'Specializes in traditional desi wheat varieties and A2 dairy products.',
    certifications: []
  }
];

const getProductData = (farmerIds) => [
  {
    name: 'Organic Desi Wheat Flour (Atta)',
    description: 'Stone-ground whole wheat flour made from traditional desi wheat varieties grown without chemicals. Rich in fiber and nutrients. Perfect for chapati, roti, and bread.',
    shortDescription: 'Stone-ground organic whole wheat flour',
    category: 'grains',
    price: { mrp: 120, selling: 95, unit: 'kg' },
    stock: { quantity: 200, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    farmer: farmerIds[0],
    tags: ['wheat', 'flour', 'organic', 'desi', 'whole grain'],
    images: ['/images/products/wheat-flour.jpg']
  },
  {
    name: 'Cold-Pressed Groundnut Oil',
    description: 'Traditional wood-pressed (kachi ghani) groundnut oil, extracted without heat to preserve all nutrients, flavor, and aroma. No chemicals, no refining.',
    shortDescription: 'Wood-pressed kachi ghani peanut oil',
    category: 'oils',
    price: { mrp: 280, selling: 240, unit: 'litre' },
    stock: { quantity: 80, unit: 'litre' },
    isOrganic: false,
    isFeatured: true,
    farmer: farmerIds[1],
    tags: ['oil', 'groundnut', 'cold-pressed', 'kachi ghani'],
    images: ['/images/products/groundnut-oil.jpg']
  },
  {
    name: 'A2 Gir Cow Ghee',
    description: 'Pure A2 Bilona ghee prepared using traditional Vedic method from Gir cow milk. Slow-churned, golden, and rich in healthy fats and vitamins.',
    shortDescription: 'Traditional Bilona Gir cow ghee',
    category: 'dairy',
    price: { mrp: 850, selling: 750, unit: 'kg' },
    stock: { quantity: 30, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    farmer: farmerIds[1],
    tags: ['ghee', 'a2', 'gir cow', 'bilona', 'dairy'],
    images: ['/images/products/ghee.jpg']
  },
  {
    name: 'Turmeric Powder (Haldi)',
    description: 'Sun-dried and stone-ground turmeric from our organic farm. High curcumin content with deep golden color and strong aroma. No artificial colors or additives.',
    shortDescription: 'Organic stone-ground turmeric powder',
    category: 'spices',
    price: { mrp: 180, selling: 145, unit: 'kg' },
    stock: { quantity: 50, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    farmer: farmerIds[0],
    tags: ['turmeric', 'haldi', 'spice', 'organic'],
    images: ['/images/products/turmeric.jpg']
  },
  {
    name: 'Organic Toor Dal (Arhar)',
    description: 'Naturally grown toor dal (pigeon pea) without pesticides or chemical fertilizers. Higher protein content, great taste, and quick cooking.',
    shortDescription: 'Pesticide-free organic toor dal',
    category: 'pulses',
    price: { mrp: 160, selling: 130, unit: 'kg' },
    stock: { quantity: 100, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    farmer: farmerIds[0],
    tags: ['dal', 'toor', 'arhar', 'pulses', 'organic'],
    images: ['/images/products/toor-dal.jpg']
  }
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // ── Superuser ─────────────────────────────────────────────
    const adminPhone = process.env.ADMIN_PHONE || '9999999999';
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@healthifyhaat.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

    const existingAdmin = await User.findOne({ phone: adminPhone });
    if (existingAdmin) {
      console.log(`ℹ️  Superuser already exists: ${existingAdmin.userId}`);
    } else {
      const admin = new User({
        name: process.env.ADMIN_NAME || 'Super Admin',
        phone: adminPhone,
        email: adminEmail,
        password: adminPassword,
        role: 'superuser',
        isVerified: true
      });
      await admin.save();
      console.log(`✅ Superuser created:`);
      console.log(`   ID    : ${admin.userId}`);
      console.log(`   Phone : ${adminPhone}`);
      console.log(`   Email : ${adminEmail}`);
      console.log(`   Pass  : ${adminPassword}`);
    }

    // ── Farmers ───────────────────────────────────────────────
    const farmerIds = [];
    for (const f of farmers) {
      const existing = await Farmer.findOne({ phone: f.phone });
      if (existing) {
        farmerIds.push(existing._id);
        console.log(`ℹ️  Farmer already exists: ${existing.farmerId} — ${existing.name}`);
      } else {
        const farmer = new Farmer(f);
        await farmer.save();
        farmerIds.push(farmer._id);
        console.log(`✅ Farmer created: ${farmer.farmerId} — ${farmer.name}`);
      }
    }

    // ── Products ──────────────────────────────────────────────
    const productData = getProductData(farmerIds);
    for (const p of productData) {
      const existing = await Product.findOne({ name: p.name });
      if (existing) {
        console.log(`ℹ️  Product already exists: ${existing.productId} — ${existing.name}`);
      } else {
        const product = new Product(p);
        await product.save();
        console.log(`✅ Product created: ${product.productId} — ${product.name}`);
      }
    }

    console.log('\n🌿 Seed complete!\n');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
};

seed();
