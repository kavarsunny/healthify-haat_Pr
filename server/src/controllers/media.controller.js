import SiteMedia from '../models/SiteMedia.model.js';

const DEFAULT_MEDIA = [
  { key: 'shop_hero_banner', title: 'Shop Top Banner', section: 'shop', imageUrl: '/image/hero-v-shape.jpg', isActive: true },
  { key: 'about_hero_photo', title: 'About Us Hero Photo', section: 'about', imageUrl: '/image/image-copy.png', isActive: true },
  { key: 'about_beliefs_photo', title: 'Our Beliefs Photo', section: 'about', imageUrl: '/image/image-copy-2.png', isActive: true },
  { key: 'mission_community_photo', title: 'Community Photo', section: 'about', imageUrl: '/image/image-copy-3.png', isActive: true },
  { key: 'approach_main_photo', title: 'Our Approach Main Photo', section: 'about', imageUrl: '/image/image-copy-4.png', isActive: true },
  { key: 'contact_hero_photo', title: 'Contact Hero Photo', section: 'contact', imageUrl: '/image/image-copy-9.png', isActive: true }
];

const ensureDefaultMedia = async () => {
  const count = await SiteMedia.countDocuments();
  if (count === 0) {
    await SiteMedia.insertMany(DEFAULT_MEDIA);
  }
};

// GET /api/media — public
export const getMedia = async (req, res) => {
  try {
    await ensureDefaultMedia();
    const filter = req.query.all === 'true' ? {} : { isActive: true };
    if (req.query.section) filter.section = req.query.section;
    const items = await SiteMedia.find(filter).sort({ section: 1, createdAt: 1 });
    return res.json({ success: true, data: items });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/media — superuser
export const createMedia = async (req, res) => {
  try {
    const item = new SiteMedia(req.body);
    await item.save();
    return res.status(201).json({ success: true, message: 'Banner / photo created.', data: item });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// PATCH /api/media/:id — superuser
export const updateMedia = async (req, res) => {
  try {
    const item = await SiteMedia.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Banner / photo not found.' });
    return res.json({ success: true, message: 'Banner / photo updated.', data: item });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/media/:id — superuser
export const deleteMedia = async (req, res) => {
  try {
    const item = await SiteMedia.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Banner / photo not found.' });
    return res.json({ success: true, message: 'Banner / photo deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
