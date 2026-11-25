import Farmer from '../models/Farmer.model.js';

// GET /api/farmers  — public
export const getFarmers = async (req, res) => {
  try {
    const farmers = await Farmer.find({ isActive: true }).select('-__v');
    return res.json({ success: true, data: farmers });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/farmers/:farmerId  — public
export const getFarmerById = async (req, res) => {
  try {
    const farmer = await Farmer.findOne({ farmerId: req.params.farmerId, isActive: true });
    if (!farmer) return res.status(404).json({ success: false, message: 'Farmer not found.' });
    return res.json({ success: true, data: farmer });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/farmers  — superuser only
export const createFarmer = async (req, res) => {
  try {
    const farmer = new Farmer(req.body);
    await farmer.save();
    return res.status(201).json({ success: true, message: 'Farmer created.', data: farmer });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// PATCH /api/farmers/:farmerId  — superuser only
export const updateFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.findOneAndUpdate(
      { farmerId: req.params.farmerId },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!farmer) return res.status(404).json({ success: false, message: 'Farmer not found.' });
    return res.json({ success: true, message: 'Farmer updated.', data: farmer });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};
