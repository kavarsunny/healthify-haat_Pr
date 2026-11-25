import mongoose from 'mongoose';
import User from '../models/User.model.js';
import Product from '../models/Product.model.js';

// GET /api/wishlist — get user's wishlisted products
export const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'wishlist',
      populate: { path: 'farmer', select: 'farmerId name village district state farmingType' }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const items = (user.wishlist || []).filter(Boolean);
    return res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/wishlist/:productId — add product to wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await Product.findOne({
      $or: [{ productId }, { _id: mongoose.isValidObjectId(productId) ? productId : null }]
    });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const user = await User.findById(req.user._id);
    if (!user.wishlist) user.wishlist = [];

    const isAlreadyWishlisted = user.wishlist.some(id => id.toString() === product._id.toString());
    if (!isAlreadyWishlisted) {
      user.wishlist.push(product._id);
      await user.save();
    }

    return res.json({
      success: true,
      message: 'Product added to wishlist.',
      count: user.wishlist.length,
      isWishlisted: true
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/wishlist/:productId — remove product from wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await Product.findOne({
      $or: [{ productId }, { _id: mongoose.isValidObjectId(productId) ? productId : null }]
    });

    const user = await User.findById(req.user._id);
    if (user && user.wishlist && product) {
      user.wishlist = user.wishlist.filter(id => id.toString() !== product._id.toString());
      await user.save();
    }

    return res.json({
      success: true,
      message: 'Product removed from wishlist.',
      count: user?.wishlist?.length || 0,
      isWishlisted: false
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/wishlist/sync — sync array of productIds from localStorage
export const syncWishlist = async (req, res) => {
  try {
    const { productIds = [] } = req.body;
    if (!Array.isArray(productIds) || !productIds.length) {
      return res.json({ success: true, message: 'No items to sync.' });
    }

    const products = await Product.find({
      productId: { $in: productIds }
    });

    const user = await User.findById(req.user._id);
    if (!user.wishlist) user.wishlist = [];

    const existingSet = new Set(user.wishlist.map(id => id.toString()));
    for (const p of products) {
      if (!existingSet.has(p._id.toString())) {
        user.wishlist.push(p._id);
        existingSet.add(p._id.toString());
      }
    }

    await user.save();
    return res.json({
      success: true,
      message: 'Wishlist synced successfully.',
      count: user.wishlist.length
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
