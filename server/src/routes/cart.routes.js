import { Router } from 'express';
import { getCart, addToCart, updateCartItem, clearCart, checkout } from '../controllers/cart.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

// All cart routes require auth (customer)
router.use(protect);

router.get('/', getCart);
router.post('/add', addToCart);
router.patch('/update', updateCartItem);
router.delete('/clear', clearCart);
router.post('/checkout', checkout);

export default router;
