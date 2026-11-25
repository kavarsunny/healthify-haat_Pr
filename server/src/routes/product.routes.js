import { Router } from 'express';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/product.controller.js';
import { protect, superuserOnly } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', getProducts);
router.get('/:productId', getProductById);

// Superuser only
router.post('/', protect, superuserOnly, createProduct);
router.patch('/:productId', protect, superuserOnly, updateProduct);
router.delete('/:productId', protect, superuserOnly, deleteProduct);

export default router;
