import { Router } from 'express';
import { getMyOrders, getOrderById, trackOrder } from '../controllers/order.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

// Public order status tracking by Order ID
router.get('/track/:orderId', trackOrder);

// Customer protected routes
router.use(protect);
router.get('/', getMyOrders);
router.get('/:orderId', getOrderById);

export default router;
