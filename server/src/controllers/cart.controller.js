import mongoose from 'mongoose';
import User from '../models/User.model.js';
import Product from '../models/Product.model.js';

// GET /api/cart  — customer
export const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'cart.productId',
      select: 'productId name price images isActive stock',
      populate: { path: 'farmer', select: 'farmerId name' }
    });

    const cart = user.cart
      .filter(item => item.productId && item.productId.isActive)
      .map(item => ({
        product: item.productId,
        quantity: item.quantity,
        subtotal: item.productId.price.selling * item.quantity
      }));

    const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
    return res.json({ success: true, data: { items: cart, total, count: cart.length } });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/cart/add  — customer
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) return res.status(400).json({ success: false, message: 'productId is required.' });

    const product = await Product.findOne({
      $or: [{ productId }, { _id: productId.match(/^[a-f\d]{24}$/i) ? productId : null }],
      isActive: true
    });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    if (product.stock.quantity < quantity) {
      return res.status(400).json({ success: false, message: `Only ${product.stock.quantity} in stock.` });
    }

    const user = await User.findById(req.user._id);
    const existingIdx = user.cart.findIndex(i => i.productId.toString() === product._id.toString());

    if (existingIdx >= 0) {
      user.cart[existingIdx].quantity += parseInt(quantity);
    } else {
      user.cart.push({ productId: product._id, quantity: parseInt(quantity) });
    }
    await user.save();

    return res.json({ success: true, message: 'Added to cart.', cartCount: user.cart.length });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/cart/update  — customer
export const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || quantity == null) {
      return res.status(400).json({ success: false, message: 'productId and quantity required.' });
    }

    const productQuery = mongoose.isValidObjectId(productId)
      ? { $or: [{ productId }, { _id: productId }] }
      : { productId };
    const product = await Product.findOne(productQuery);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });

    const user = await User.findById(req.user._id);
    const idx = user.cart.findIndex(i => i.productId.toString() === product._id.toString());

    if (idx === -1) return res.status(404).json({ success: false, message: 'Item not in cart.' });

    if (parseInt(quantity) <= 0) {
      user.cart.splice(idx, 1);
    } else {
      user.cart[idx].quantity = parseInt(quantity);
    }
    await user.save();
    return res.json({ success: true, message: 'Cart updated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/cart/clear  — customer
export const clearCart = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { $set: { cart: [] } });
    return res.json({ success: true, message: 'Cart cleared.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/cart/checkout  — customer
// Builds WhatsApp order message and creates an order record
export const checkout = async (req, res) => {
  try {
    const { deliveryAddress, notes } = req.body;
    const user = await User.findById(req.user._id).populate({
      path: 'cart.productId',
      populate: { path: 'farmer', select: 'farmerId name brandName' }
    });

    if (!user.cart.length) {
      return res.status(400).json({ success: false, message: 'Cart is empty.' });
    }

    const activeCartItems = user.cart.filter(i => i.productId?.isActive);
    const items = activeCartItems.map(i => ({
      product: i.productId._id,
      productId: i.productId.productId,
      name: i.productId.name,
      price: i.productId.price.selling,
      quantity: i.quantity,
      subtotal: i.productId.price.selling * i.quantity
    }));

    const totalAmount = items.reduce((s, i) => s + i.subtotal, 0);

    // Build WhatsApp message with Seller ID
    const waLines = activeCartItems.map(i => {
      const p = i.productId;
      const sellerTag = p.farmer?.farmerId ? ` | Seller ID: ${p.farmer.farmerId}` : '';
      return `- ${p.name} (ID: ${p.productId}${sellerTag}) x${i.quantity} = ₹${p.price.selling * i.quantity}`;
    });
    const waMsg = encodeURIComponent(
      `🌿 Healthify Haat Order\n\nCustomer: ${user.name} (${user.phone})\n\nItems:\n${waLines.join('\n')}\n\nTotal: ₹${totalAmount}\n\nAddress: ${deliveryAddress?.street || ''}, ${deliveryAddress?.city || ''}\n\nNotes: ${notes || 'None'}`
    );
    const waUrl = `https://wa.me/919016011150?text=${waMsg}`;

    // Save order
    const Order = (await import('../models/Order.model.js')).default;
    const order = new Order({
      user: user._id,
      items,
      totalAmount,
      status: 'pending',
      orderType: 'whatsapp',
      deliveryAddress,
      notes
    });
    await order.save();

    // Clear cart
    user.cart = [];
    await user.save();

    return res.json({
      success: true,
      message: 'Order placed. Redirecting to WhatsApp.',
      orderId: order.orderId,
      whatsappUrl: waUrl
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
