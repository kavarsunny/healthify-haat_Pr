import Category from '../models/Category.model.js';

const DEFAULT_CATEGORIES = [
  { slug: 'all', label: 'All Products', image: '/image/hero-v-shape.jpg', order: 0 },
  { slug: 'grains', label: 'Grains & Pulses', image: '/image/sharbati-wheat.jpg', order: 1 },
  { slug: 'dairy', label: 'Dairy & Ghee', image: '/image/desi-ghee.jpg', order: 2 },
  { slug: 'spices', label: 'Spices', image: '/image/red-chilli.jpg', order: 3 },
  { slug: 'oils', label: 'Oils', image: '/image/groundnut-oil.jpg', order: 4 },
  { slug: 'herbal', label: 'Herbs & Honey', image: '/image/raw-honey.jpg', order: 5 }
];

const ensureDefaultCategories = async () => {
  const count = await Category.countDocuments();
  if (count === 0) {
    await Category.insertMany(DEFAULT_CATEGORIES);
  }
};

// GET /api/categories — public
export const getCategories = async (req, res) => {
  try {
    await ensureDefaultCategories();
    const filter = req.query.all === 'true' ? {} : { isActive: true };
    const categories = await Category.find(filter).sort({ order: 1, createdAt: 1 });
    return res.json({ success: true, data: categories });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/categories — superuser
export const createCategory = async (req, res) => {
  try {
    const { slug, label, image, order, isActive } = req.body;
    const cleanSlug = (slug || label || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim();
    const category = new Category({
      slug: cleanSlug,
      label,
      image: image || '/image/hero-v-shape.jpg',
      order: Number(order) || 0,
      isActive: isActive !== false
    });
    await category.save();
    return res.status(201).json({ success: true, message: 'Category created.', data: category });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// PATCH /api/categories/:id — superuser
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!category) return res.status(404).json({ success: false, message: 'Category not found.' });
    return res.json({ success: true, message: 'Category updated.', data: category });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/categories/:id — superuser
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found.' });
    return res.json({ success: true, message: 'Category deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
