import Farmer from '../models/Farmer.model.js';

// GET /api/farmers  — public
export const getFarmers = async (req, res) => {
  try {
    const filter = req.query.all === 'true' ? {} : { isActive: true };
    const farmers = await Farmer.find(filter).sort({ createdAt: -1 }).select('-__v');
    return res.json({ success: true, data: farmers });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/farmers/:farmerId  — public
export const getFarmerById = async (req, res) => {
  try {
    const farmer = await Farmer.findOne({ farmerId: req.params.farmerId, isActive: true });
    if (!farmer) return res.status(404).json({ success: false, message: 'Farmer / Seller not found.' });
    return res.json({ success: true, data: farmer });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/farmers  — superuser only
export const createFarmer = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (!payload.farmerId || !payload.farmerId.trim()) {
      delete payload.farmerId;
    }
    if (!payload.phone || !payload.phone.trim()) {
      delete payload.phone;
    }
    const farmer = new Farmer(payload);
    await farmer.save();
    return res.status(201).json({ success: true, message: 'Farmer / Seller created.', data: farmer });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// PATCH /api/farmers/:farmerId  — superuser only
export const updateFarmer = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (!payload.phone || !payload.phone.trim()) {
      delete payload.phone;
    }
    const farmer = await Farmer.findOneAndUpdate(
      { farmerId: req.params.farmerId },
      { $set: payload },
      { new: true, runValidators: true }
    );
    if (!farmer) return res.status(404).json({ success: false, message: 'Farmer / Seller not found.' });
    return res.json({ success: true, message: 'Farmer / Seller updated.', data: farmer });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/farmers/:farmerId  — superuser only
export const deleteFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.findOneAndDelete({ farmerId: req.params.farmerId });
    if (!farmer) return res.status(404).json({ success: false, message: 'Farmer / Seller not found.' });
    return res.json({ success: true, message: 'Farmer / Seller deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
