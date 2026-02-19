import express from 'express';
import * as orderController from '../controllers/orderController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', orderController.getUserOrders);
router.post('/', orderController.createOrder);
router.get('/:id', orderController.getOrderById);
router.put('/:id/status', authorize('admin'), orderController.updateOrderStatus);
router.put('/:id/cancel', orderController.cancelOrder);

// Admin routes
router.get('/admin/all', authorize('admin'), orderController.getAllOrders);

export default router;
