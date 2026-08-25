import { Router } from 'express';
import {
  deleteUser,
  getAdminUsers,
  getDashboardStats,
  toggleUserStatus,
} from '../controllers/adminController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/dashboard', authenticateToken, requireAdmin, getDashboardStats);
router.get('/users', authenticateToken, requireAdmin, getAdminUsers);
router.put('/users/:id/status', authenticateToken, requireAdmin, toggleUserStatus);
router.delete('/users/:id', authenticateToken, requireAdmin, deleteUser);

export default router;
