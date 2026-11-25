import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Farmer from './models/Farmer.model.js';
import Product from './models/Product.model.js';
import { connectDB } from './config/db.js';

dotenv.config();

const FARMERS_DATA = [
  {
    farmerId: 'FRM-PATEL01',
    name: 'Rameshbhai Patel',
    phone: '9876543210',
    village: 'Karsanpur',
    district: 'Anand',
    state: 'Gujarat',
    farmingType: 'organic',
    bio: 'Pioneer of organic groundnut and traditional grains in Charotar belt. Practicing zero-chemical farming for 22 years.',
    certifications: ['PGS-India Organic', 'Jaivik Bharat'],
    isActive: true
  },
  {
    farmerId: 'FRM-SAVITA02',
    name: 'Savitaben Chauhan',
    phone: '9876543211',
    village: 'Paliyad',
    district: 'Bhavnagar',
    state: 'Gujarat',
    farmingType: 'natural',
    bio: 'Dedicated custodian of indigenous Gir cows and traditional Vedic Bilona ghee preparation. Champion of desi pulse seeds.',
    certifications: ['Vedic Krishi Certified', 'Natural Farming Council'],
    isActive: true
  },
  {
    farmerId: 'FRM-BALWIN03',
    name: 'Sardar Balwinder Singh',
    phone: '9876543212',
    village: 'Kotkapura',
    district: 'Faridkot',
    state: 'Punjab',
    farmingType: 'organic',
    bio: 'Leader of regenerative agriculture in Punjab. Cultivates ancient Khapli wheat, aged basmati paddy, and mustard.',
    certifications: ['NPOP Organic Certified', 'SGS Organic'],
    isActive: true
  },
  {
    farmerId: 'FRM-DEVEND04',
    name: 'Devendra Sharma',
    phone: '9876543213',
    village: 'Pushkar',
    district: 'Ajmer',
    state: 'Rajasthan',
    farmingType: 'natural',
    bio: 'Expert in arid natural spice farming. Grows unadulterated cumin, fenugreek, carom, and cold-pressed sesame.',
    certifications: ['PGS-India Organic'],
    isActive: true
  },
  {
    farmerId: 'FRM-MAHADE05',
    name: 'Mahadev Shelke',
    phone: '9876543214',
    village: 'Junnar',
    district: 'Pune',
    state: 'Maharashtra',
    farmingType: 'organic',
    bio: 'Traditional millet and Indrayani rice grower nestled in the Western Ghats foothills. Zero chemical usage since 2008.',
    certifications: ['Millet Board Certified', 'PGS-India'],
    isActive: true
  },
  {
    farmerId: 'FRM-SUNDAR06',
    name: 'Sundaramurthy Chettiar',
    phone: '9876543215',
    village: 'Pollachi',
    district: 'Coimbatore',
    state: 'Tamil Nadu',
    farmingType: 'organic',
    bio: 'Multi-generational coconut and hill spice farmer. Produces cold-pressed virgin coconut oil, Malabar pepper, and cloves.',
    certifications: ['Spices Board Organic', 'India Organic'],
    isActive: true
  },
  {
    farmerId: 'FRM-KAMLA07',
    name: 'Kamla Devi Rawat',
    phone: '9876543216',
    village: 'Ranikhet',
    district: 'Almora',
    state: 'Uttarakhand',
    farmingType: 'natural',
    bio: 'Himalayan mountain farmer cultivating native Chitra rajma, red rice, wild forest raw honey, and wild amla.',
    certifications: ['Uttarakhand Organic Board Certified'],
    isActive: true
  },
  {
    farmerId: 'FRM-GHULAM08',
    name: 'Ghulam Mohammad Lone',
    phone: '9876543217',
    village: 'Pampore',
    district: 'Pulwama',
    state: 'Jammu & Kashmir',
    farmingType: 'natural',
    bio: 'Specialist Kashmiri saffron and dry fruit grower. Produces authentic Mongra saffron and GI-tagged Kashmiri chillies.',
    certifications: ['Kashmir Saffron GI Registered', 'Natural Farming'],
    isActive: true
  },
  {
    farmerId: 'FRM-MALLAP09',
    name: 'Mallappa Gouda',
    phone: '9876543218',
    village: 'Sirsi',
    district: 'Uttara Kannada',
    state: 'Karnataka',
    farmingType: 'organic',
    bio: 'Eco-farming activist cultivating high-curcumin Salem turmeric, cinnamon, and ayurvedic medicinal plants.',
    certifications: ['PGS-India Organic', 'Ayush Herb Cert'],
    isActive: true
  },
  {
    farmerId: 'FRM-RADHES10',
    name: 'Radheshyam Meena',
    phone: '9876543219',
    village: 'Hoshangabad',
    district: 'Narmadapuram',
    state: 'Madhya Pradesh',
    farmingType: 'organic',
    bio: 'Fertile Narmada basin farmer specializing in certified organic toor dal, desi chana, and unpolished pulses.',
    certifications: ['Jaivik Bharat', 'NPOP Organic'],
    isActive: true
  }
];

const PRODUCTS_DATA = (farmersMap) => [
  // ── GRAINS (12 products) ──
  {
    productId: 'PRD-GRAIN-01',
    name: 'Sharbati Whole Wheat Flour (Atta)',
    description: '100% stone-ground unadulterated whole wheat flour from traditional Sehore Sharbati grains. Naturally sweet, high in dietary fiber and protein. Ideal for soft rotis and parathas.',
    shortDescription: 'Pure stone-ground Sharbati whole wheat atta',
    category: 'grains',
    price: { mrp: 120, selling: 95, unit: 'kg' },
    stock: { quantity: 250, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['wheat', 'atta', 'grain', 'sharbati', 'stone-ground', 'organic'],
    images: ['/image/sharbati-wheat.jpg'],
    ratings: { average: 4.8, count: 142 },
    farmer: farmersMap['FRM-BALWIN03']
  },
  {
    productId: 'PRD-GRAIN-02',
    name: 'Khapli (Emmer) Ancient Wheat Flour',
    description: 'Ancient heirloom grain known as Khapli or Emmer. Low glycemic index, easily digestible gluten structure, perfect for diabetics and mindful eaters.',
    shortDescription: 'Low-GI ancient emmer wheat flour for healthy rotis',
    category: 'grains',
    price: { mrp: 170, selling: 135, unit: 'kg' },
    stock: { quantity: 180, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['khapli', 'emmer', 'wheat', 'low gi', 'ancient grain'],
    images: ['/image/sharbati-wheat.jpg'],
    ratings: { average: 4.9, count: 88 },
    farmer: farmersMap['FRM-BALWIN03']
  },
  {
    productId: 'PRD-GRAIN-03',
    name: 'Royal Aged Himalayan Basmati Rice',
    description: 'Long grain aromatic traditional Basmati paddy grown along Himalayan river streams. Aged naturally for 2 years for extra-long fluffiness and captivating fragrance.',
    shortDescription: 'Naturally aged authentic Himalayan basmati rice',
    category: 'grains',
    price: { mrp: 180, selling: 145, unit: 'kg' },
    stock: { quantity: 180, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['rice', 'basmati', 'grain', 'aged rice', 'organic'],
    images: ['/image/basmati-rice.jpg'],
    ratings: { average: 4.9, count: 156 },
    farmer: farmersMap['FRM-BALWIN03']
  },
  {
    productId: 'PRD-GRAIN-04',
    name: 'Aromatic Indrayani Sticky Rice',
    description: 'Indigenous aromatic rice from the Western Ghats. Soft texture, rich aroma, and natural sweetness. Ideal for daily Indian meals, khichdi, and kheer.',
    shortDescription: 'Fragrant native Maharashtrian Indrayani rice',
    category: 'grains',
    price: { mrp: 135, selling: 110, unit: 'kg' },
    stock: { quantity: 140, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['rice', 'indrayani', 'aromatic', 'khichdi'],
    images: ['/image/basmati-rice.jpg'],
    ratings: { average: 4.7, count: 64 },
    farmer: farmersMap['FRM-MAHADE05']
  },
  {
    productId: 'PRD-GRAIN-05',
    name: 'Unpolished Sona Masoori Rice',
    description: 'Lightweight, low-starch aromatic medium-grain rice. Unpolished to retain the bran layer packed with essential B vitamins and fiber.',
    shortDescription: 'Unpolished South Indian Sona Masoori table rice',
    category: 'grains',
    price: { mrp: 125, selling: 98, unit: 'kg' },
    stock: { quantity: 200, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['rice', 'sona masoori', 'unpolished', 'daily staple'],
    images: ['/image/basmati-rice.jpg'],
    ratings: { average: 4.6, count: 72 },
    farmer: farmersMap['FRM-RADHES10']
  },
  {
    productId: 'PRD-GRAIN-06',
    name: 'Himalayan Red Rice (Iron-Rich)',
    description: 'Wild mountain red rice harvested from high-altitude terrace farms of Uttarakhand. Loaded with anthocyanin antioxidants and natural minerals.',
    shortDescription: 'Antioxidant-dense Himalayan red rice',
    category: 'grains',
    price: { mrp: 195, selling: 160, unit: 'kg' },
    stock: { quantity: 90, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['red rice', 'himalayan', 'iron rich', 'antioxidants'],
    images: ['/image/basmati-rice.jpg'],
    ratings: { average: 4.8, count: 53 },
    farmer: farmersMap['FRM-KAMLA07']
  },
  {
    productId: 'PRD-GRAIN-07',
    name: 'Organic Foxtail Millet (Kangni)',
    description: 'Ancient grain rich in complex carbs, calcium, and dietary fiber. Excellent gluten-free alternative to rice and wheat.',
    shortDescription: 'Gluten-free nutrient-rich Foxtail millet grain',
    category: 'grains',
    price: { mrp: 150, selling: 120, unit: 'kg' },
    stock: { quantity: 120, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['millet', 'foxtail', 'kangni', 'gluten-free'],
    images: ['/image/sharbati-wheat.jpg'],
    ratings: { average: 4.7, count: 41 },
    farmer: farmersMap['FRM-MAHADE05']
  },
  {
    productId: 'PRD-GRAIN-08',
    name: 'Desi Pearl Millet (Bajra) Flour',
    description: 'Freshly stone-ground indigenous Rajasthani Bajra. Rich in iron, phosphorus, and warmth. Perfect for traditional winter rotlas.',
    shortDescription: 'Stone-ground Rajasthani desi bajra atta',
    category: 'grains',
    price: { mrp: 95, selling: 75, unit: 'kg' },
    stock: { quantity: 160, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['bajra', 'millet', 'pearl millet', 'winter flour'],
    images: ['/image/sharbati-wheat.jpg'],
    ratings: { average: 4.6, count: 68 },
    farmer: farmersMap['FRM-DEVEND04']
  },
  {
    productId: 'PRD-GRAIN-09',
    name: 'Sorghum (Jowar) Flour (Gluten-Free)',
    description: 'Naturally gluten-free white Jowar stone-milled to ultra-fine perfection. Light on the stomach and rich in plant-based proteins.',
    shortDescription: 'Pure gluten-free stone-milled jowar flour',
    category: 'grains',
    price: { mrp: 105, selling: 85, unit: 'kg' },
    stock: { quantity: 150, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['jowar', 'sorghum', 'gluten-free', 'flour'],
    images: ['/image/sharbati-wheat.jpg'],
    ratings: { average: 4.8, count: 59 },
    farmer: farmersMap['FRM-MAHADE05']
  },
  {
    productId: 'PRD-GRAIN-10',
    name: 'Finger Millet (Ragi / Nachni) Flour',
    description: 'Sun-dried sprouted Ragi grain flour containing 10x the calcium of milk. Ideal for growing kids, lactating mothers, and fitness enthusiasts.',
    shortDescription: 'High-calcium sprouted finger millet ragi flour',
    category: 'grains',
    price: { mrp: 115, selling: 90, unit: 'kg' },
    stock: { quantity: 130, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['ragi', 'nachni', 'calcium', 'superfood'],
    images: ['/image/sharbati-wheat.jpg'],
    ratings: { average: 4.9, count: 76 },
    farmer: farmersMap['FRM-MAHADE05']
  },
  {
    productId: 'PRD-GRAIN-11',
    name: 'Organic Whole Hulled Barley (Jau)',
    description: 'Traditional Jau grains cultivated without synthetic sprays. Famous for cooling the body, detoxifying kidneys, and regulating blood sugar.',
    shortDescription: 'Detoxifying cooling whole organic barley grains',
    category: 'grains',
    price: { mrp: 100, selling: 80, unit: 'kg' },
    stock: { quantity: 110, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['barley', 'jau', 'detox', 'cooling'],
    images: ['/image/sharbati-wheat.jpg'],
    ratings: { average: 4.5, count: 32 },
    farmer: farmersMap['FRM-BALWIN03']
  },
  {
    productId: 'PRD-GRAIN-12',
    name: 'GI-Tagged Bhalia Durum Wheat',
    description: 'Renowned rainfed wheat variety from the Bhal tract of Gujarat. High protein and gluten strength, naturally sweet and golden.',
    shortDescription: 'Authentic rainfed Bhalia durum wheat',
    category: 'grains',
    price: { mrp: 140, selling: 115, unit: 'kg' },
    stock: { quantity: 190, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['bhalia', 'wheat', 'durum', 'gujarat'],
    images: ['/image/sharbati-wheat.jpg'],
    ratings: { average: 4.9, count: 95 },
    farmer: farmersMap['FRM-PATEL01']
  },

  // ── PULSES (12 products) ──
  {
    productId: 'PRD-PULSE-13',
    name: 'Unpolished Organic Toor Dal (Arhar)',
    description: 'Pesticide-free naturally sun-dried Toor Dal sourced directly from smallholder pulse farmers. Free from water, oil, or chemical polishing.',
    shortDescription: 'Zero polish farm-fresh organic toor dal',
    category: 'pulses',
    price: { mrp: 175, selling: 140, unit: 'kg' },
    stock: { quantity: 120, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['dal', 'toor', 'pulses', 'arhar', 'organic', 'unpolished'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.8, count: 112 },
    farmer: farmersMap['FRM-PATEL01']
  },
  {
    productId: 'PRD-PULSE-14',
    name: 'Native Organic Whole Green Moong',
    description: 'Native Indian whole green gram harvested using zero-budget natural farming practices. Excellent for sprouting, rich in easily digestible protein.',
    shortDescription: 'Native variety whole green moong beans',
    category: 'pulses',
    price: { mrp: 160, selling: 125, unit: 'kg' },
    stock: { quantity: 90, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['moong', 'pulses', 'green gram', 'sprouts', 'organic'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.7, count: 64 },
    farmer: farmersMap['FRM-SAVITA02']
  },
  {
    productId: 'PRD-PULSE-15',
    name: 'Yellow Moong Dal (Split & Washed)',
    description: 'Gentle, light-on-the-digestive-tract yellow moong dal. Prepared from unpolished grains without any synthetic food color or wax coating.',
    shortDescription: 'Easy-to-digest wholesome yellow moong dal',
    category: 'pulses',
    price: { mrp: 170, selling: 135, unit: 'kg' },
    stock: { quantity: 100, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['moong', 'yellow dal', 'easy digest', 'khichdi'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.8, count: 52 },
    farmer: farmersMap['FRM-SAVITA02']
  },
  {
    productId: 'PRD-PULSE-16',
    name: 'Unpolished Desi Chana Dal',
    description: 'Nutty and aromatic split Bengal gram made from pure native brown chickpeas. Retains natural zinc, iron, and dietary fibers.',
    shortDescription: 'Pure unpolished desi chana dal',
    category: 'pulses',
    price: { mrp: 135, selling: 110, unit: 'kg' },
    stock: { quantity: 140, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['chana dal', 'bengal gram', 'unpolished', 'protein'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.6, count: 47 },
    farmer: farmersMap['FRM-RADHES10']
  },
  {
    productId: 'PRD-PULSE-17',
    name: 'Desi Brown Chickpeas (Kala Chana)',
    description: 'High-fiber native Indian black chickpeas. Ideal for traditional curries, morning sprouts, and fasting prasad.',
    shortDescription: 'High-protein desi kala chana for sprouting',
    category: 'pulses',
    price: { mrp: 120, selling: 95, unit: 'kg' },
    stock: { quantity: 150, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['kala chana', 'black chickpea', 'sprouts', 'energy'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.7, count: 83 },
    farmer: farmersMap['FRM-RADHES10']
  },
  {
    productId: 'PRD-PULSE-18',
    name: 'Organic Bold White Kabuli Chana',
    description: 'Large-size organic chickpeas with buttery texture and nutty taste. Perfect for classic restaurant-style Punjabi chole.',
    shortDescription: 'Jumbo bold organic kabuli chana',
    category: 'pulses',
    price: { mrp: 180, selling: 145, unit: 'kg' },
    stock: { quantity: 130, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['kabuli chana', 'chole', 'chickpeas', 'organic'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.8, count: 91 },
    farmer: farmersMap['FRM-DEVEND04']
  },
  {
    productId: 'PRD-PULSE-19',
    name: 'Organic Whole Black Urad (Kali Dal)',
    description: 'Rich and earthy whole black gram essential for authentic slow-cooked Dal Makhani. Grown with farmyard manure and bio-fertilizers.',
    shortDescription: 'Authentic whole black urad for dal makhani',
    category: 'pulses',
    price: { mrp: 160, selling: 130, unit: 'kg' },
    stock: { quantity: 110, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['urad', 'black dal', 'makhani', 'unpolished'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.9, count: 67 },
    farmer: farmersMap['FRM-RADHES10']
  },
  {
    productId: 'PRD-PULSE-20',
    name: 'Split Urad Dal with Chilka',
    description: 'Natural split urad with skin intact. Superior in fiber content, best suited for crispy vadas, dosas, and nourishing gravies.',
    shortDescription: 'Split black gram with nutrient-rich skin',
    category: 'pulses',
    price: { mrp: 155, selling: 125, unit: 'kg' },
    stock: { quantity: 95, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['urad dal', 'chilka', 'south indian', 'dosa'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.6, count: 39 },
    farmer: farmersMap['FRM-RADHES10']
  },
  {
    productId: 'PRD-PULSE-21',
    name: 'Organic Red Lentils (Masoor Malka Dal)',
    description: 'Quick-cooking split red lentils without polish. Velvety smooth texture, rich in folate, iron, and plant-based protein.',
    shortDescription: 'Smooth quick-cooking organic red masoor dal',
    category: 'pulses',
    price: { mrp: 130, selling: 105, unit: 'kg' },
    stock: { quantity: 120, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['masoor', 'red lentils', 'malka', 'quick cook'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.7, count: 48 },
    farmer: farmersMap['FRM-BALWIN03']
  },
  {
    productId: 'PRD-PULSE-22',
    name: 'Himalayan Chitra Rajma (Kidney Beans)',
    description: 'Speckled mountain kidney beans from high reaches of Almora. Cooks extremely soft with melt-in-the-mouth gravy without stomach heaviness.',
    shortDescription: 'Authentic high-altitude Chitra rajma beans',
    category: 'pulses',
    price: { mrp: 205, selling: 165, unit: 'kg' },
    stock: { quantity: 140, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['rajma', 'chitra', 'kidney beans', 'himalayan'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.9, count: 128 },
    farmer: farmersMap['FRM-KAMLA07']
  },
  {
    productId: 'PRD-PULSE-23',
    name: 'Kashmiri Red Rajma (Small Bean)',
    description: 'Famous tiny dark-red kidney beans from the Kashmir valley. Distinct deep crimson color, rich aroma, and natural buttery texture.',
    shortDescription: 'Traditional Kashmiri small red kidney beans',
    category: 'pulses',
    price: { mrp: 225, selling: 180, unit: 'kg' },
    stock: { quantity: 85, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['rajma', 'kashmir', 'red beans', 'delicacy'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.9, count: 104 },
    farmer: farmersMap['FRM-GHULAM08']
  },
  {
    productId: 'PRD-PULSE-24',
    name: 'Organic White Cowpea (Lobia)',
    description: 'Nutritious black-eyed peas sourced directly from chemical-free dryland farms. Excellent addition to light salads and homestyle curry.',
    shortDescription: 'Nutritious unpolished white cowpeas (lobia)',
    category: 'pulses',
    price: { mrp: 145, selling: 115, unit: 'kg' },
    stock: { quantity: 105, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['lobia', 'cowpea', 'black eyed peas', 'salad'],
    images: ['/image/toor-dal.jpg'],
    ratings: { average: 4.6, count: 37 },
    farmer: farmersMap['FRM-SAVITA02']
  },

  // ── SPICES (13 products) ──
  {
    productId: 'PRD-SPICE-25',
    name: 'High Curcumin Salem Turmeric Powder',
    description: 'Sun-dried natural Salem turmeric roots slow-milled under cool temperatures. Lab-verified 5%+ natural curcumin content.',
    shortDescription: 'High-potency 5% curcumin golden turmeric powder',
    category: 'spices',
    price: { mrp: 180, selling: 145, unit: 'kg' },
    stock: { quantity: 90, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['turmeric', 'haldi', 'curcumin', 'anti-inflammatory'],
    images: ['/image/turmeric-haldi.jpg'],
    ratings: { average: 4.9, count: 165 },
    farmer: farmersMap['FRM-MALLAP09']
  },
  {
    productId: 'PRD-SPICE-26',
    name: 'Kashmiri Lal Mirch Powder',
    description: 'Pure sun-dried whole Kashmiri chillies ground gently to retain volatile oils. Bright natural ruby red color with pleasant mild pungency.',
    shortDescription: 'Pure vibrant mild Kashmiri red chilli powder',
    category: 'spices',
    price: { mrp: 250, selling: 200, unit: 'kg' },
    stock: { quantity: 75, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['chilli', 'mirch', 'kashmiri', 'spices'],
    images: ['/image/red-chilli.jpg'],
    ratings: { average: 4.9, count: 184 },
    farmer: farmersMap['FRM-GHULAM08']
  },
  {
    productId: 'PRD-SPICE-27',
    name: 'Guntur Fiery Red Chilli Powder',
    description: 'Famous Guntur chillies harvested from Andhra fertile plains. Delivers an intense, fiery hot punch and deep earthy flavor to Indian curries.',
    shortDescription: 'Bold spicy hot Guntur red chilli powder',
    category: 'spices',
    price: { mrp: 220, selling: 175, unit: 'kg' },
    stock: { quantity: 85, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['guntur', 'spicy chilli', 'hot', 'south indian'],
    images: ['/image/red-chilli.jpg'],
    ratings: { average: 4.7, count: 62 },
    farmer: farmersMap['FRM-PATEL01']
  },
  {
    productId: 'PRD-SPICE-28',
    name: 'Roasted Whole Cumin Seeds (Jeera)',
    description: 'Bold fragrant cumin seeds cultivated under Rajasthan winter sunshine. High essential thymol oils and unforgettable aroma.',
    shortDescription: 'Bold aromatic whole organic cumin seeds',
    category: 'spices',
    price: { mrp: 380, selling: 310, unit: 'kg' },
    stock: { quantity: 65, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['cumin', 'jeera', 'spices', 'digestive'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.8, count: 139 },
    farmer: farmersMap['FRM-DEVEND04']
  },
  {
    productId: 'PRD-SPICE-29',
    name: 'Traditional Dhana Jeeru Masala Powder',
    description: 'Timeless blend of fragrant roasted coriander seeds and cumin. Prepared in small artisanal batches according to authentic Gujarati recipes.',
    shortDescription: 'Roasted coriander-cumin blend spice powder',
    category: 'spices',
    price: { mrp: 240, selling: 190, unit: 'kg' },
    stock: { quantity: 80, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['dhana jeeru', 'coriander cumin', 'masala', 'gujarati'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.8, count: 94 },
    farmer: farmersMap['FRM-DEVEND04']
  },
  {
    productId: 'PRD-SPICE-30',
    name: 'Whole Green Coriander Seeds (Dhana)',
    description: 'Round, plump, pale green whole coriander seeds bursting with citrusy sweet floral aromas. Zero chemical fumigation.',
    shortDescription: 'Aromatic unpolished whole coriander seeds',
    category: 'spices',
    price: { mrp: 190, selling: 150, unit: 'kg' },
    stock: { quantity: 110, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['coriander', 'dhana', 'whole spices'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.7, count: 48 },
    farmer: farmersMap['FRM-DEVEND04']
  },
  {
    productId: 'PRD-SPICE-31',
    name: 'Royal Green Cardamom (Chhoti Elaichi)',
    description: 'Handpicked bold 8mm+ emerald green cardamom pods from Pollachi Western Ghat plantations. Extremely rich in natural sweet aromatic oils.',
    shortDescription: 'Bold 8mm+ whole green cardamom pods (100g)',
    category: 'spices',
    price: { mrp: 350, selling: 280, unit: 'packet' },
    stock: { quantity: 70, unit: 'packet' },
    isOrganic: true,
    isFeatured: true,
    tags: ['cardamom', 'elaichi', 'green cardamom', 'aromatic'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.9, count: 118 },
    farmer: farmersMap['FRM-SUNDAR06']
  },
  {
    productId: 'PRD-SPICE-32',
    name: 'Handpicked Whole Cloves (Laung)',
    description: 'Plump whole clove buds with complete heads intact. Rich in eugenol essential oils, strong antiseptic and warming flavor profile.',
    shortDescription: 'Oil-rich whole aromatic clove buds (100g)',
    category: 'spices',
    price: { mrp: 275, selling: 220, unit: 'packet' },
    stock: { quantity: 65, unit: 'packet' },
    isOrganic: true,
    isFeatured: false,
    tags: ['cloves', 'laung', 'whole spice', 'aromatic'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.8, count: 57 },
    farmer: farmersMap['FRM-SUNDAR06']
  },
  {
    productId: 'PRD-SPICE-33',
    name: 'Malabar Bold Black Pepper (Kali Mirch)',
    description: 'Sun-dried high-piperine tellicherry bold peppercorns from ancient vines. Intense woody spice, pungent heat, and medicinal potency.',
    shortDescription: 'Bold whole Malabar black peppercorns (100g)',
    category: 'spices',
    price: { mrp: 245, selling: 195, unit: 'packet' },
    stock: { quantity: 95, unit: 'packet' },
    isOrganic: true,
    isFeatured: false,
    tags: ['black pepper', 'kali mirch', 'tellicherry', 'spices'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.8, count: 82 },
    farmer: farmersMap['FRM-SUNDAR06']
  },
  {
    productId: 'PRD-SPICE-34',
    name: 'Pure Ceylon Cinnamon Sticks (Dalchini)',
    description: 'True thin-bark Ceylon cinnamon (Cinnamomum verum) rolled into soft quills. Low in coumarin, gentle sweet taste, and heart-healthy.',
    shortDescription: 'True Ceylon sweet cinnamon quills (100g)',
    category: 'spices',
    price: { mrp: 210, selling: 165, unit: 'packet' },
    stock: { quantity: 80, unit: 'packet' },
    isOrganic: true,
    isFeatured: false,
    tags: ['cinnamon', 'dalchini', 'ceylon', 'true cinnamon'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.9, count: 64 },
    farmer: farmersMap['FRM-MALLAP09']
  },
  {
    productId: 'PRD-SPICE-35',
    name: 'Small Black Mustard Seeds (Rai)',
    description: 'Tiny sharp desi mustard seeds grown in Punjab. Indispensable for crackling South Indian and Gujarati tadkas.',
    shortDescription: 'Pungent whole black mustard seeds',
    category: 'spices',
    price: { mrp: 110, selling: 85, unit: 'kg' },
    stock: { quantity: 120, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['mustard', 'rai', 'tadka', 'pungent'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.6, count: 41 },
    farmer: farmersMap['FRM-BALWIN03']
  },
  {
    productId: 'PRD-SPICE-36',
    name: 'Organic Fenugreek Seeds (Methi Dana)',
    description: 'Golden yellow whole methi seeds renowned for aiding glucose regulation, digestion, and lactating mothers.',
    shortDescription: 'Pure whole organic fenugreek seeds',
    category: 'spices',
    price: { mrp: 120, selling: 95, unit: 'kg' },
    stock: { quantity: 100, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['methi', 'fenugreek', 'diabetes', 'digestive'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.7, count: 53 },
    farmer: farmersMap['FRM-DEVEND04']
  },
  {
    productId: 'PRD-SPICE-37',
    name: 'Desi Carom Seeds (Ajwain)',
    description: 'Thymol-rich pungent carom seeds harvested from Pushkar sand plains. Excellent natural digestive remedy for gas and acidity.',
    shortDescription: 'Fragrant high-thymol desi ajwain seeds',
    category: 'spices',
    price: { mrp: 175, selling: 140, unit: 'kg' },
    stock: { quantity: 75, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['ajwain', 'carom seeds', 'digestive', 'acidity'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.8, count: 62 },
    farmer: farmersMap['FRM-DEVEND04']
  },

  // ── OILS (6 products) ──
  {
    productId: 'PRD-OIL-38',
    name: 'Cold-Pressed Wood-Pressed Groundnut Oil',
    description: 'Traditional wood-pressed (Mara Chekku) groundnut oil. Extracted at low temperatures without bleaching, refining, or argemone contamination.',
    shortDescription: 'Unrefined cold-pressed kachi ghani peanut oil',
    category: 'oils',
    price: { mrp: 290, selling: 240, unit: 'litre' },
    stock: { quantity: 110, unit: 'litre' },
    isOrganic: true,
    isFeatured: true,
    tags: ['oil', 'groundnut', 'cold-pressed', 'wood-pressed', 'kachi ghani'],
    images: ['/image/groundnut-oil.jpg'],
    ratings: { average: 4.9, count: 210 },
    farmer: farmersMap['FRM-PATEL01']
  },
  {
    productId: 'PRD-OIL-39',
    name: 'Wood-Pressed Kachi Ghani Mustard Oil',
    description: 'Slow cold-pressed from native black mustard seeds in a wooden Kolhu. Pungent sinus-clearing aroma, rich in natural ALA Omega-3 fatty acids.',
    shortDescription: 'Authentic strong pungent kachi ghani sarson oil',
    category: 'oils',
    price: { mrp: 240, selling: 195, unit: 'litre' },
    stock: { quantity: 95, unit: 'litre' },
    isOrganic: true,
    isFeatured: true,
    tags: ['mustard oil', 'sarson', 'kachi ghani', 'cold pressed'],
    images: ['/image/mustard-oil.jpg'],
    ratings: { average: 4.8, count: 174 },
    farmer: farmersMap['FRM-BALWIN03']
  },
  {
    productId: 'PRD-OIL-40',
    name: 'Cold-Pressed Virgin Sesame (Til) Oil',
    description: 'Extracted from native white sesame seeds using traditional stone presses. Deep nutty aroma, natural antioxidants (Sesamol), ideal for cooking and Ayurvedic massage.',
    shortDescription: '100% pure cold-pressed gingelly sesame oil',
    category: 'oils',
    price: { mrp: 360, selling: 290, unit: 'litre' },
    stock: { quantity: 60, unit: 'litre' },
    isOrganic: true,
    isFeatured: false,
    tags: ['sesame oil', 'til', 'gingelly', 'ayurveda'],
    images: ['/image/groundnut-oil.jpg'],
    ratings: { average: 4.8, count: 88 },
    farmer: farmersMap['FRM-DEVEND04']
  },
  {
    productId: 'PRD-OIL-41',
    name: 'Cold-Pressed Virgin Coconut Oil',
    description: 'Extracted from fresh, mature coconut meat without heat treatment or chemical bleaching. Pleasant tropical aroma, high Lauric acid (MCTs).',
    shortDescription: 'Raw unrefined virgin cold-pressed coconut oil',
    category: 'oils',
    price: { mrp: 390, selling: 320, unit: 'litre' },
    stock: { quantity: 70, unit: 'litre' },
    isOrganic: true,
    isFeatured: true,
    tags: ['coconut oil', 'virgin coconut oil', 'keto', 'pollachi'],
    images: ['/image/groundnut-oil.jpg'],
    ratings: { average: 4.9, count: 145 },
    farmer: farmersMap['FRM-SUNDAR06']
  },
  {
    productId: 'PRD-OIL-42',
    name: 'Cold-Pressed Pure Sunflower Oil',
    description: 'Extracted from organically cultivated sunflower seeds. Light, neutral flavor with a high smoke point, rich in natural Vitamin E.',
    shortDescription: 'Chemical-free unrefined cold-pressed sunflower oil',
    category: 'oils',
    price: { mrp: 260, selling: 210, unit: 'litre' },
    stock: { quantity: 80, unit: 'litre' },
    isOrganic: true,
    isFeatured: false,
    tags: ['sunflower oil', 'light cooking oil', 'vitamin e'],
    images: ['/image/groundnut-oil.jpg'],
    ratings: { average: 4.7, count: 61 },
    farmer: farmersMap['FRM-PATEL01']
  },
  {
    productId: 'PRD-OIL-43',
    name: 'Wood-Pressed Flaxseed (Alsi) Oil',
    description: 'Cold-pressed from organic golden flaxseeds without heat. Richest vegetarian source of Alpha-Linolenic Acid (Omega-3) for heart and joint health.',
    shortDescription: 'Pure vegan Omega-3 rich cold-pressed flaxseed oil',
    category: 'oils',
    price: { mrp: 420, selling: 340, unit: 'litre' },
    stock: { quantity: 50, unit: 'litre' },
    isOrganic: true,
    isFeatured: false,
    tags: ['flaxseed oil', 'alsi', 'omega 3', 'heart health'],
    images: ['/image/mustard-oil.jpg'],
    ratings: { average: 4.9, count: 42 },
    farmer: farmersMap['FRM-BALWIN03']
  },

  // ── DAIRY (2 products) ──
  {
    productId: 'PRD-DAIRY-44',
    name: 'Pure A2 Gir Cow Vedic Bilona Ghee',
    description: 'Crafted using the ancient 5-stage Bilona method from curd made of A2 milk from free-grazing indigenous Gir cows. Golden, granular, deeply aromatic.',
    shortDescription: 'Traditional cultured A2 Gir cow Bilona ghee',
    category: 'dairy',
    price: { mrp: 890, selling: 750, unit: 'kg' },
    stock: { quantity: 60, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['ghee', 'a2', 'gir cow', 'bilona', 'dairy', 'ayurvedic'],
    images: ['/image/desi-ghee.jpg'],
    ratings: { average: 5.0, count: 289 },
    farmer: farmersMap['FRM-SAVITA02']
  },
  {
    productId: 'PRD-DAIRY-45',
    name: 'Cultured Desi Buffalo Danedar Ghee',
    description: 'Slow-simmered artisanal buffalo ghee made from naturally cultured makkhan. Distinct granular texture, rich butterfat, ideal for traditional sweets and parathas.',
    shortDescription: 'Cultured artisanal granular buffalo desi ghee',
    category: 'dairy',
    price: { mrp: 750, selling: 620, unit: 'kg' },
    stock: { quantity: 55, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['buffalo ghee', 'danedar', 'desi ghee', 'pure'],
    images: ['/image/desi-ghee.jpg'],
    ratings: { average: 4.8, count: 96 },
    farmer: farmersMap['FRM-SAVITA02']
  },

  // ── HERBAL & SUPERFOODS (5 products) ──
  {
    productId: 'PRD-HERB-46',
    name: 'Wild Forest Raw Unfiltered Honey',
    description: 'Raw, unpasteurized honey gathered by traditional tribal foragers from mountain wild bee hives in Uttarakhand. Packed with natural pollen, enzymes, and propolis.',
    shortDescription: '100% raw wild mountain flower honey',
    category: 'herbal',
    price: { mrp: 350, selling: 280, unit: 'kg' },
    stock: { quantity: 85, unit: 'kg' },
    isOrganic: true,
    isFeatured: true,
    tags: ['honey', 'raw honey', 'wild forest', 'immunity', 'unpasteurized'],
    images: ['/image/raw-honey.jpg'],
    ratings: { average: 4.9, count: 198 },
    farmer: farmersMap['FRM-KAMLA07']
  },
  {
    productId: 'PRD-HERB-47',
    name: 'Tulsi Infused Wild Forest Honey',
    description: 'Natural mountain honey gently steeped with Krishna Tulsi leaves. Powerful Ayurvedic tonic for seasonal coughs, sore throats, and daily immunity.',
    shortDescription: 'Ayurvedic holy basil infused forest honey',
    category: 'herbal',
    price: { mrp: 390, selling: 320, unit: 'kg' },
    stock: { quantity: 60, unit: 'kg' },
    isOrganic: true,
    isFeatured: false,
    tags: ['honey', 'tulsi', 'ayurvedic', 'immunity tonic'],
    images: ['/image/raw-honey.jpg'],
    ratings: { average: 4.8, count: 74 },
    farmer: farmersMap['FRM-KAMLA07']
  },
  {
    productId: 'PRD-HERB-48',
    name: 'Royal Kashmiri Mongra Saffron (Kesar)',
    description: 'Grade-A Pure Mongra Saffron from Pampore, Kashmir. Highest crocin and safranal levels for unmatched golden hue, heavenly aroma, and wellness.',
    shortDescription: '100% pure authentic Kashmiri Mongra saffron (1g)',
    category: 'herbal',
    price: { mrp: 550, selling: 450, unit: 'piece' },
    stock: { quantity: 150, unit: 'piece' },
    isOrganic: true,
    isFeatured: true,
    tags: ['saffron', 'kesar', 'kashmir', 'mongra', 'immunity'],
    images: ['/image/turmeric-haldi.jpg'],
    ratings: { average: 5.0, count: 231 },
    farmer: farmersMap['FRM-GHULAM08']
  },
  {
    productId: 'PRD-HERB-49',
    name: 'Organic Ashwagandha Root Powder',
    description: 'Finely milled organic Ashwagandha (Withania somnifera) roots. Famous adaptogen for stress reduction, restful sleep, and youthful vitality.',
    shortDescription: 'Stress relief adaptogenic ashwagandha powder (150g)',
    category: 'herbal',
    price: { mrp: 230, selling: 180, unit: 'packet' },
    stock: { quantity: 80, unit: 'packet' },
    isOrganic: true,
    isFeatured: false,
    tags: ['ashwagandha', 'herbal', 'adaptogen', 'sleep', 'vitality'],
    images: ['/image/turmeric-haldi.jpg'],
    ratings: { average: 4.8, count: 85 },
    farmer: farmersMap['FRM-MALLAP09']
  },
  {
    productId: 'PRD-HERB-50',
    name: 'Organic Moringa Leaf Superfood Powder',
    description: 'Nutrient-packed green moringa leaf powder harvested from organic drumstick trees in Tamil Nadu. Loaded with 92 nutrients, 46 antioxidants, and essential amino acids.',
    shortDescription: 'Daily superfood green moringa oleifera powder (150g)',
    category: 'herbal',
    price: { mrp: 180, selling: 140, unit: 'packet' },
    stock: { quantity: 90, unit: 'packet' },
    isOrganic: true,
    isFeatured: false,
    tags: ['moringa', 'superfood', 'antioxidant', 'green energy'],
    images: ['/image/cumin-seeds.jpg'],
    ratings: { average: 4.7, count: 69 },
    farmer: farmersMap['FRM-SUNDAR06']
  }
];

async function seed() {
  try {
    await connectDB();
    console.log('Seeding 10 farmers and 50 organic products...');

    // 1. Seed or Update 10 Farmers
    const farmersMap = {};
    for (const f of FARMERS_DATA) {
      let existing = await Farmer.findOne({ farmerId: f.farmerId });
      if (!existing) {
        existing = await Farmer.create(f);
        console.log(`✓ Created Farmer: ${f.name} (${f.farmerId})`);
      } else {
        Object.assign(existing, f);
        await existing.save();
        console.log(`✓ Updated Farmer: ${f.name} (${f.farmerId})`);
      }
      farmersMap[f.farmerId] = existing._id;
    }

    // 2. Clear old products and insert fresh 50 Products
    await Product.deleteMany({});
    console.log('✓ Cleared previous products for clean 50-product catalog');

    const products = PRODUCTS_DATA(farmersMap);
    let createdCount = 0;

    for (const p of products) {
      await Product.create(p);
      createdCount++;
    }

    console.log(`\n🎉 SEED SUCCESSFUL!`);
    console.log(`Total Farmers in DB: ${await Farmer.countDocuments()}`);
    console.log(`Total Products in DB: ${await Product.countDocuments()}`);
    console.log(`Created: ${createdCount} products`);

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
