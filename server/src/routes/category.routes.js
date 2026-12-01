import { Router } from 'express';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../controllers/category.controller.js';
import { protect, superuserOnly } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', getCategories);
router.post('/', protect, superuserOnly, createCategory);
router.patch('/:id', protect, superuserOnly, updateCategory);
router.delete('/:id', protect, superuserOnly, deleteCategory);

export default router;
