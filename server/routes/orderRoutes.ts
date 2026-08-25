import { Router } from 'express';
import {
  adminGetAllOrders,
  adminUpdateOrderStatus,
  adminVerifyPayment,
  createOrder,
  getMyOrders,
  getOrderById,
  submitPayment,
} from '../controllers/orderController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = Router();

// Customer endpoints
router.post('/', authenticateToken, createOrder);
router.get('/my-orders', authenticateToken, getMyOrders);
router.get('/:id', authenticateToken, getOrderById);
router.post('/:id/payment', authenticateToken, submitPayment);

// Admin endpoints
router.get('/admin/all', authenticateToken, requireAdmin, adminGetAllOrders);
router.put('/admin/:id/status', authenticateToken, requireAdmin, adminUpdateOrderStatus);
router.put('/admin/:id/verify-payment', authenticateToken, requireAdmin, adminVerifyPayment);

export default router;
