import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Farmer from './models/Farmer.model.js';
import Product from './models/Product.model.js';
import { connectDB } from './config/db.js';

dotenv.config();

const farmerProduce = [
  {
    name: 'Sharbati Whole Wheat Flour (Atta)',
    description: '100% stone-ground unadulterated whole wheat flour from traditional Sehore Sharbati grains. Naturally sweet, high in dietary fiber and protein. Ideal for soft rotis, parathas, and traditional breads.',
    shortDescription: 'Pure stone-ground Sharbati whole wheat atta',
    category: 'grains',
    price: { mrp: 120, selling: 95, unit: 'kg' },
    stock: { quantity: 250, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['wheat', 'atta', 'grain', 'sharbati', 'stone-ground', 'organic'],
    images: ['/image/home-grains.png']
  },
  {
    name: 'Royal Aged Basmati Rice',
    description: 'Long grain aromatic traditional Basmati paddy grown along Himalayan river streams without synthetic fertilizers. Aged naturally for 2 years for extra-long fluffiness and captivating fragrance.',
    shortDescription: 'Naturally aged authentic Himalayan basmati rice',
    category: 'grains',
    price: { mrp: 180, selling: 145, unit: 'kg' },
    stock: { quantity: 180, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['rice', 'basmati', 'grain', 'aged rice', 'organic'],
    images: ['/image/home-grains.png']
  },
  {
    name: 'Unpolished Organic Toor Dal (Arhar)',
    description: 'Pesticide-free naturally sun-dried Toor Dal sourced directly from smallholder pulse farmers. Free from water, oil, or chemical polishing to preserve 100% natural nutritional value.',
    shortDescription: 'Zero polish farm-fresh organic toor dal',
    category: 'pulses',
    price: { mrp: 175, selling: 140, unit: 'kg' },
    stock: { quantity: 120, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['dal', 'toor', 'pulses', 'arhar', 'organic', 'unpolished'],
    images: ['/image/farmer-hands.png']
  },
  {
    name: 'Organic Green Moong Whole',
    description: 'Native Indian whole green gram harvested using zero-budget natural farming practices. Excellent for sprouting, rich in easily digestible protein, minerals, and dietary fiber.',
    shortDescription: 'Native variety whole green moong beans',
    category: 'pulses',
    price: { mrp: 160, selling: 125, unit: 'kg' },
    stock: { quantity: 90, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['moong', 'pulses', 'green gram', 'sprouts', 'organic'],
    images: ['/image/farmer-hands.png']
  },
  {
    name: 'Kashmiri Red Chilli Powder (Lal Mirch)',
    description: 'Pure sun-dried whole red chillies slow ground to retain natural volatile oils and vibrant deep red color. Mildly spicy with intense smoky aroma and sweet undertones.',
    shortDescription: 'Sun-dried pure stone-ground Kashmiri red chilli',
    category: 'spices',
    price: { mrp: 260, selling: 210, unit: 'kg' },
    stock: { quantity: 70, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['masala', 'spices', 'chilli', 'mirch', 'kashmiri', 'pure'],
    images: ['/image/home-grains.png']
  },
  {
    name: 'Salem High-Curcumin Turmeric Powder (Haldi)',
    description: 'Traditional Salem variety turmeric with tested 4.8%+ natural curcumin content. Hand-harvested, boiled in copper vessels, sun-dried and ground without artificial color or starch.',
    shortDescription: '4.8%+ Curcumin pure golden turmeric powder',
    category: 'spices',
    price: { mrp: 210, selling: 165, unit: 'kg' },
    stock: { quantity: 110, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['haldi', 'turmeric', 'spices', 'curcumin', 'masala', 'ayurvedic'],
    images: ['/image/farmer-hands.png']
  },
  {
    name: 'Roasted Cumin Seeds (Jeera)',
    description: 'Hand-picked bold cumin seeds grown in arid Saurashtra soils. Known for their distinct earthy aroma and rich essential oil content. Free from dusting agents and stones.',
    shortDescription: 'Aromatic bold organic cumin seeds (Jeera)',
    category: 'spices',
    price: { mrp: 380, selling: 310, unit: 'kg' },
    stock: { quantity: 60, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['jeera', 'cumin', 'spices', 'masala', 'organic'],
    images: ['/image/home-grains.png']
  },
  {
    name: 'Dhana Jeeru Special Blend Masala',
    description: 'Traditional Gujarati blend of freshly roasted coriander seeds and aromatic cumin seeds, stone ground in perfect golden ratio. The soul of Indian curries and sabzis.',
    shortDescription: 'Stone-ground coriander-cumin aromatic spice blend',
    category: 'spices',
    price: { mrp: 240, selling: 190, unit: 'kg' },
    stock: { quantity: 85, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['dhana jeeru', 'coriander', 'cumin', 'masala', 'blend'],
    images: ['/image/farmer-hands.png']
  },
  {
    name: 'Pure A2 Gir Cow Vedic Bilona Ghee',
    description: 'Traditional hand-churned Bilona ghee prepared from curd of grass-fed indigenous Gir cows. Made in small batches on earthen firewood chulhas. Rich golden granular texture with divine aroma.',
    shortDescription: 'Vedic bilona churned A2 Gir cow ghee',
    category: 'dairy',
    price: { mrp: 950, selling: 820, unit: 'litre' },
    stock: { quantity: 45, unit: 'litre' },
    isOrganic: true,
    isFeatured: true,
    tags: ['ghee', 'a2 ghee', 'bilona', 'gir cow', 'dairy', 'vedic'],
    images: ['/image/farmer-hands.png']
  },
  {
    name: 'Wood-Pressed Groundnut (Peanut) Oil',
    description: 'Extracted using traditional wooden chekku / kachi ghani below 40°C temperature. Unrefined, unbleached, retaining natural nutty flavor, phytosterols, and natural vitamin E.',
    shortDescription: 'Cold wood-pressed traditional groundnut oil',
    category: 'oils',
    price: { mrp: 290, selling: 245, unit: 'litre' },
    stock: { quantity: 150, unit: 'litre' },
    isOrganic: true,
    isFeatured: true,
    tags: ['oil', 'groundnut oil', 'wood-pressed', 'kachi ghani', 'cold-pressed'],
    images: ['/image/home-grains.png']
  },
  {
    name: 'Kachi Ghani Pure Mustard Oil (Sarson Tel)',
    description: 'First press pungent yellow and black mustard seed oil pressed in wooden mills. Pungent authentic aroma with zero mineral oil, argemone oil, or chemical solvent residues.',
    shortDescription: 'Pungent cold-pressed raw mustard oil',
    category: 'oils',
    price: { mrp: 240, selling: 195, unit: 'litre' },
    stock: { quantity: 100, unit: 'litre' },
    isOrganic: true,
    isFeatured: false,
    tags: ['mustard oil', 'sarson', 'wood-pressed', 'oils', 'kachi ghani'],
    images: ['/image/farmer-hands.png']
  },
  {
    name: 'Pure Wild Forest Raw Honey',
    description: 'Unfiltered, unheated wild flora honey harvested by tribal beekeepers from pristine forest blooms. Retains natural bee pollen, enzymes, propolis, and medicinal benefits.',
    shortDescription: 'Raw unpasteurized multi-floral forest honey',
    category: 'herbal',
    price: { mrp: 450, selling: 380, unit: 'kg' },
    stock: { quantity: 40, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['honey', 'raw honey', 'forest', 'herbal', 'ayurvedic', 'natural'],
    images: ['/image/farmer-hands.png']
  }
];

const seedProduce = async () => {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB for Produce Seeding');

    let farmer = await Farmer.findOne();
    if (!farmer) {
      farmer = new Farmer({
        name: 'Ramesh Patel',
        phone: '9825000001',
        village: 'Keshod',
        district: 'Junagadh',
        state: 'Gujarat',
        farmingType: 'organic',
        bio: 'Pioneer organic farmer cultivating heirloom grains, native spices, and A2 Gir dairy for over 18 years.'
      });
      await farmer.save();
      console.log('✅ Created default farmer:', farmer.farmerId);
    }

    let inserted = 0;
    for (const item of farmerProduce) {
      const existing = await Product.findOne({ name: item.name });
      if (!existing) {
        const prod = new Product({
          ...item,
          farmer: farmer._id
        });
        await prod.save();
        inserted++;
        console.log(`🌾 Added product: ${prod.name} (${prod.category})`);
      } else {
        // Ensure farmer is linked
        if (!existing.farmer) {
          existing.farmer = farmer._id;
          await existing.save();
        }
      }
    }

    console.log(`\n🎉 Seeded ${inserted} new farmer products (Grains, Masala, Pulses, Ghee, Oils)!`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding produce:', err);
    process.exit(1);
  }
};

seedProduce();
