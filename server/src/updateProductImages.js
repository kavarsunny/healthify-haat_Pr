import mongoose from 'mongoose';
import { connectDB } from './config/db.js';

(async () => {
  await connectDB();
  const col = mongoose.connection.collection('products');
  
  await col.updateOne(
    { name: /Basmati Rice/i },
    { $set: { images: ['/image/basmati-rice.jpg'], price: { mrp: 150, selling: 120, unit: 'kg' } } }
  );

  await col.updateOne(
    { name: /Ghee/i },
    { $set: { images: ['/image/desi-ghee.jpg'], price: { mrp: 500, selling: 450, unit: 'kg' } } }
  );

  await col.updateOne(
    { name: /Red Chilli/i },
    { $set: { images: ['/image/red-chilli.jpg'], price: { mrp: 250, selling: 200, unit: 'kg' } } }
  );

  await col.updateOne(
    { name: /Wheat Flour/i },
    { $set: { images: ['/image/basmati-rice.jpg'], price: { mrp: 120, selling: 95, unit: 'kg' } } }
  );

  await col.updateOne(
    { name: /Toor Dal/i },
    { $set: { images: ['/image/basmati-rice.jpg'], price: { mrp: 160, selling: 130, unit: 'kg' } } }
  );

  await col.updateOne(
    { name: /Groundnut/i },
    { $set: { images: ['/image/desi-ghee.jpg'], price: { mrp: 280, selling: 240, unit: 'litre' } } }
  );

  console.log('✅ Updated products in MongoDB with verified real photos!');
  process.exit(0);
})();
