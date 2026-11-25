import { Router } from 'express';
import { getDashboard, getAllUsers, toggleUserStatus } from '../controllers/admin.controller.js';
import { getAllOrders, updateOrderStatus } from '../controllers/order.controller.js';
import { protect, superuserOnly } from '../middleware/auth.middleware.js';

const router = Router();

router.use(protect, superuserOnly);

router.get('/dashboard', getDashboard);
router.get('/users', getAllUsers);
router.patch('/users/:userId/toggle', toggleUserStatus);
router.get('/orders', getAllOrders);
router.patch('/orders/:orderId/status', updateOrderStatus);

export default router;
