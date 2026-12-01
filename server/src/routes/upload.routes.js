import { Router } from 'express';
import { uploadImage } from '../controllers/upload.controller.js';
import { protect, superuserOnly } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/', protect, superuserOnly, uploadImage);

export default router;
