import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      default: () => `ORD-${uuidv4().slice(0, 8).toUpperCase()}`,
      unique: true,
      immutable: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        productId: String, // human-readable snapshot
        name: String,      // snapshot at time of order
        price: Number,
        quantity: { type: Number, required: true, min: 1 },
        subtotal: Number
      }
    ],
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending'
    },
    orderType: {
      type: String,
      enum: ['whatsapp', 'direct'],
      default: 'whatsapp'
    },
    deliveryAddress: {
      name: String,
      phone: String,
      street: String,
      city: String,
      state: String,
      pincode: String
    },
    notes: String
  },
  { timestamps: true }
);

orderSchema.index({ orderId: 1 });
orderSchema.index({ user: 1 });
orderSchema.index({ status: 1 });

const Order = mongoose.model('Order', orderSchema);
export default Order;
