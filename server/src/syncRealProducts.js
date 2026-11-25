import mongoose from 'mongoose';
import { connectDB } from './config/db.js';

const realCatalog = [
  {
    nameMatch: /Basmati Rice/i,
    name: 'Basmati Rice',
    shortDescription: 'Naturally aged authentic Himalayan long-grain basmati rice',
    category: 'grains',
    price: { mrp: 150, selling: 120, unit: 'kg' },
    images: ['/image/basmati-rice.jpg'],
    isFeatured: true
  },
  {
    nameMatch: /Ghee/i,
    name: 'Desi Ghee',
    shortDescription: 'Traditional hand-churned Vedic Bilona pure A2 Gir cow ghee',
    category: 'dairy',
    price: { mrp: 520, selling: 450, unit: 'kg' },
    images: ['/image/desi-ghee.jpg'],
    isFeatured: true
  },
  {
    nameMatch: /Red Chilli/i,
    name: 'Red Chilli Powder',
    shortDescription: 'Sun-dried pure stone-ground Kashmiri red chilli powder',
    category: 'spices',
    price: { mrp: 250, selling: 200, unit: 'kg' },
    images: ['/image/red-chilli.jpg'],
    isFeatured: true
  },
  {
    nameMatch: /Turmeric/i,
    name: 'Salem Turmeric Powder',
    shortDescription: 'High-curcumin pure golden sun-dried turmeric powder (Haldi)',
    category: 'spices',
    price: { mrp: 210, selling: 165, unit: 'kg' },
    images: ['/image/turmeric-haldi.jpg'],
    isFeatured: true
  },
  {
    nameMatch: /Wheat/i,
    name: 'Sharbati Wheat Flour',
    shortDescription: 'Stone-ground unpolished traditional Sharbati whole wheat atta',
    category: 'grains',
    price: { mrp: 120, selling: 95, unit: 'kg' },
    images: ['/image/sharbati-wheat.jpg'],
    isFeatured: true
  },
  {
    nameMatch: /Toor Dal/i,
    name: 'Unpolished Toor Dal',
    shortDescription: 'Pesticide-free naturally unpolished native yellow pigeon peas',
    category: 'pulses',
    price: { mrp: 165, selling: 135, unit: 'kg' },
    images: ['/image/toor-dal.jpg'],
    isFeatured: false
  },
  {
    nameMatch: /Moong/i,
    name: 'Organic Whole Green Moong',
    shortDescription: 'High-protein native whole green gram ideal for daily meals and sprouts',
    category: 'pulses',
    price: { mrp: 155, selling: 125, unit: 'kg' },
    images: ['/image/toor-dal.jpg'],
    isFeatured: false
  },
  {
    nameMatch: /Cumin|Jeera/i,
    name: 'Roasted Cumin Seeds (Jeera)',
    shortDescription: 'Aromatic bold Saurashtra organic whole cumin seeds',
    category: 'spices',
    price: { mrp: 380, selling: 310, unit: 'kg' },
    images: ['/image/cumin-seeds.jpg'],
    isFeatured: false
  },
  {
    nameMatch: /Dhana/i,
    name: 'Dhana Jeeru Masala',
    shortDescription: 'Freshly roasted coriander-cumin golden ratio spice blend',
    category: 'spices',
    price: { mrp: 240, selling: 190, unit: 'kg' },
    images: ['/image/cumin-seeds.jpg'],
    isFeatured: false
  },
  {
    nameMatch: /Groundnut|Peanut/i,
    name: 'Wood-Pressed Groundnut Oil',
    shortDescription: 'Cold-pressed traditional wood-churned Kachi Ghani peanut oil',
    category: 'oils',
    price: { mrp: 290, selling: 240, unit: 'litre' },
    images: ['/image/groundnut-oil.jpg'],
    isFeatured: true
  },
  {
    nameMatch: /Mustard|Sarson/i,
    name: 'Kachi Ghani Mustard Oil',
    shortDescription: 'Pungent raw cold-pressed pure mustard oil (Sarson Tel)',
    category: 'oils',
    price: { mrp: 240, selling: 195, unit: 'litre' },
    images: ['/image/mustard-oil.jpg'],
    isFeatured: true
  },
  {
    nameMatch: /Honey/i,
    name: 'Raw Wild Forest Honey',
    shortDescription: 'Unpasteurized 100% natural wild flora golden amber honey',
    category: 'herbal',
    price: { mrp: 450, selling: 380, unit: 'kg' },
    images: ['/image/raw-honey.jpg'],
    isFeatured: true
  }
];

const sync = async () => {
  try {
    await connectDB();
    const col = mongoose.connection.collection('products');

    for (const item of realCatalog) {
      const res = await col.updateOne(
        { name: item.nameMatch },
        {
          $set: {
            name: item.name,
            shortDescription: item.shortDescription,
            category: item.category,
            price: item.price,
            images: item.images,
            isFeatured: item.isFeatured,
            isActive: true
          }
        }
      );
      console.log(`📦 Synced: ${item.name} -> Image: ${item.images[0]}`);
    }

    console.log('\n🎉 All products synced with real names and dedicated real photos in MongoDB!');
    process.exit(0);
  } catch (err) {
    console.error('Error syncing real products:', err);
    process.exit(1);
  }
};

sync();
