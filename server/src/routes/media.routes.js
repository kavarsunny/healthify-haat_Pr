import { Router } from 'express';
import { getMedia, createMedia, updateMedia, deleteMedia } from '../controllers/media.controller.js';
import { protect, superuserOnly } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', getMedia);
router.post('/', protect, superuserOnly, createMedia);
router.patch('/:id', protect, superuserOnly, updateMedia);
router.delete('/:id', protect, superuserOnly, deleteMedia);

export default router;
