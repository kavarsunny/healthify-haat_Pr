import { Router } from 'express';
import { getFarmers, getFarmerById, createFarmer, updateFarmer, deleteFarmer } from '../controllers/farmer.controller.js';
import { protect, superuserOnly } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', getFarmers);
router.get('/:farmerId', getFarmerById);

router.post('/', protect, superuserOnly, createFarmer);
router.patch('/:farmerId', protect, superuserOnly, updateFarmer);
router.delete('/:farmerId', protect, superuserOnly, deleteFarmer);

export default router;
