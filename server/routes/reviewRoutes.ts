import { Router } from 'express';
import {
  adminGetAllReviews,
  adminModerateReview,
  createReview,
  deleteReview,
  getMyReviews,
  getProjectReviews,
  updateReview,
} from '../controllers/reviewController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = Router();

// Public reviews for a project
router.get('/project/:id', getProjectReviews);

// Customer review routes
router.get('/my-reviews', authenticateToken, getMyReviews);
router.post('/', authenticateToken, createReview);
router.put('/:id', authenticateToken, updateReview);
router.delete('/:id', authenticateToken, deleteReview);

// Admin review moderation
router.get('/admin/all', authenticateToken, requireAdmin, adminGetAllReviews);
router.put('/admin/:id/moderate', authenticateToken, requireAdmin, adminModerateReview);

export default router;
