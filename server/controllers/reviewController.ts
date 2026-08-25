import { Request, Response } from 'express';
import { db } from '../db.js';
import { AuthRequest } from '../middleware/auth.js';

export const getProjectReviews = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // projectId or slug
    const reviews = await db.getReviewsByProject(id);
    return res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch reviews.' });
  }
};

export const getMyReviews = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }

    const reviews = await db.getReviewsByCustomerId(req.user.id);
    return res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch customer reviews.' });
  }
};

export const createReview = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Please log in to leave a review.' });
    }

    const { projectId, orderId, rating, comment } = req.body;

    if (!projectId || !orderId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Project ID, Order ID, rating (1-5), and review comment are required.',
      });
    }

    const numRating = Number(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be a number between 1 and 5.' });
    }

    // Validation rule 1: Only completed orders can review
    const order = await db.getOrderById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Associated order not found.' });
    }

    // Check that the order belongs to this customer
    if (order.customerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'You can only review projects you have purchased.' });
    }

    if (order.orderStatus !== 'COMPLETED' && order.paymentStatus !== 'VERIFIED') {
      return res.status(400).json({
        success: false,
        message: 'You can only review a project once your purchase has been completed and verified.',
      });
    }

    // Validation rule 2: One review per completed order
    const allReviews = await db.getAllReviews();
    const existingReviewForOrder = allReviews.find(r => r.orderId === orderId);
    if (existingReviewForOrder) {
      return res.status(400).json({
        success: false,
        message: 'You have already submitted a review for this order. You can edit your existing review.',
      });
    }

    const project = await db.getProjectById(projectId);
    const projectSlug = project ? project.slug : order.project.slug;
    const projectTitle = project ? project.title : order.project.title;

    const review = await db.createReview({
      customerId: req.user.id,
      customer: {
        id: req.user.id,
        name: req.user.name,
        profileImage: req.user.profileImage,
        email: req.user.email,
      },
      projectId,
      projectSlug,
      projectTitle,
      orderId,
      rating: numRating,
      comment: comment.trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your verified review has been posted.',
      review,
    });
  } catch (error) {
    console.error('Create review error:', error);
    return res.status(500).json({ success: false, message: 'Failed to submit review.' });
  }
};

export const updateReview = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }

    const { id } = req.params;
    const { rating, comment, status } = req.body;

    const allReviews = await db.getAllReviews();
    const existing = allReviews.find(r => r.id === id);

    if (!existing) {
      return res.status(404).json({ success: false, message: 'Review not found.' });
    }

    if (existing.customerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden: You can only edit your own reviews.' });
    }

    const updates: any = {};
    if (rating !== undefined) updates.rating = Math.min(5, Math.max(1, Number(rating)));
    if (comment !== undefined) updates.comment = comment.trim();
    if (status !== undefined && req.user.role === 'admin') updates.status = status;

    const updated = await db.updateReview(id, updates);
    return res.json({
      success: true,
      message: 'Review updated successfully.',
      review: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update review.' });
  }
};

export const deleteReview = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }

    const { id } = req.params;
    const allReviews = await db.getAllReviews();
    const existing = allReviews.find(r => r.id === id);

    if (!existing) {
      return res.status(404).json({ success: false, message: 'Review not found.' });
    }

    if (existing.customerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden: Access denied.' });
    }

    await db.deleteReview(id);
    return res.json({
      success: true,
      message: 'Review deleted successfully.',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete review.' });
  }
};

export const adminGetAllReviews = async (req: AuthRequest, res: Response) => {
  try {
    const { status, projectId } = req.query;
    const filter: any = {};
    if (status && typeof status === 'string') filter.status = status;
    if (projectId && typeof projectId === 'string') filter.projectId = projectId;

    const reviews = await db.getAllReviews(filter);
    return res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch admin reviews.' });
  }
};

export const adminModerateReview = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'APPROVED' | 'REJECTED' | 'PENDING'

    if (!['APPROVED', 'REJECTED', 'PENDING'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    const updated = await db.updateReview(id, { status });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Review not found.' });
    }

    return res.json({
      success: true,
      message: `Review status updated to ${status}.`,
      review: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to moderate review.' });
  }
};
