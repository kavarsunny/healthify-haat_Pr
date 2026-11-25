import mongoose from 'mongoose';
import Product from '../models/Product.model.js';
import Farmer from '../models/Farmer.model.js';

// GET /api/products  — public
export const getProducts = async (req, res) => {
  try {
    const { category, search, featured, page = 1, limit = 12 } = req.query;
    const query = { isActive: true };

    if (category) query.category = category;
    if (featured === 'true') query.isFeatured = true;
    if (search) query.$text = { $search: search };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('farmer', 'farmerId name village district state farmingType photo')
        .sort({ isFeatured: -1, createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Product.countDocuments(query)
    ]);

    return res.json({
      success: true,
      data: products,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        limit: parseInt(limit)
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/products/:productId  — public
export const getProductById = async (req, res) => {
  try {
    const { productId } = req.params;

    // Support both MongoDB _id and custom productId
    const product = await Product.findOne({
      $or: [{ productId }, { _id: productId.match(/^[a-f\d]{24}$/i) ? productId : null }],
      isActive: true
    }).populate('farmer', 'farmerId name village district state farmingType bio photo certifications');

    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    return res.json({ success: true, data: product });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/products  — superuser only
export const createProduct = async (req, res) => {
  try {
    const { farmerId, ...rest } = req.body;

    // Resolve farmer by farmerId string or ObjectId safely
    const farmerQuery = mongoose.isValidObjectId(farmerId)
      ? { $or: [{ farmerId }, { _id: farmerId }] }
      : { farmerId };
    const farmer = await Farmer.findOne(farmerQuery);
    if (!farmer) return res.status(404).json({ success: false, message: 'Farmer not found.' });

    const product = new Product({ ...rest, farmer: farmer._id });
    await product.save();
    await product.populate('farmer', 'farmerId name village');

    return res.status(201).json({ success: true, message: 'Product created.', data: product });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ success: false, message: 'Product with this name/slug already exists.' });
    return res.status(400).json({ success: false, message: err.message });
  }
};

// PATCH /api/products/:productId  — superuser only
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { productId: req.params.productId },
      { $set: req.body },
      { new: true, runValidators: true }
    ).populate('farmer', 'farmerId name village');

    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    return res.json({ success: true, message: 'Product updated.', data: product });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/products/:productId  — superuser only (soft delete)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { productId: req.params.productId },
      { $set: { isActive: false } },
      { new: true }
    );
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    return res.json({ success: true, message: 'Product deactivated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
