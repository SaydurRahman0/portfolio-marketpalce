import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { api, ApiError } from '../../lib/api';
import { IOrder, IReview } from '../../types';
import { Modal } from '../common/Modal';
import { StarRating } from '../common/StarRating';
import { Star, MessageSquare, Loader2, CheckCircle2 } from 'lucide-react';

interface ReviewFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: IOrder | null;
  existingReview?: IReview | null;
  onReviewSubmitted: (review: IReview) => void;
}

export const ReviewFormModal: React.FC<ReviewFormModalProps> = ({
  isOpen,
  onClose,
  order,
  existingReview,
  onReviewSubmitted,
}) => {
  const { success, error: toastError } = useToast();
  const [rating, setRating] = useState<number>(existingReview?.rating || 5);
  const [comment, setComment] = useState<string>(existingReview?.comment || '');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!order) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      setErrorMsg('Please write a short review comment.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      if (existingReview) {
        // Edit existing review
        const res = await api.updateReview(existingReview.id, {
          rating,
          comment: comment.trim(),
        });
        if (res.review) {
          onReviewSubmitted(res.review);
          success('Review updated!', 'Thank you for your feedback.');
          onClose();
        }
      } else {
        // Create new verified review
        const res = await api.createReview({
          projectId: order.projectId,
          orderId: order.id,
          rating,
          comment: comment.trim(),
        });
        if (res.review) {
          onReviewSubmitted(res.review);
          success('Review submitted!', 'Your verified review is now live.');
          onClose();
        }
      }
    } catch (err: any) {
      const msg = err instanceof ApiError ? err.message : 'Could not submit review.';
      setErrorMsg(msg);
      toastError('Review Error', msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="md"
      title={existingReview ? 'Edit Your Review' : 'Leave a Verified Review'}
      subtitle={`For purchased project: ${order.project.title}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-300 font-medium">
            {errorMsg}
          </div>
        )}

        {/* Rating selector */}
        <div className="p-4 bg-[#050505] border border-white/10 rounded-xl text-center space-y-2">
          <label className="block text-xs font-semibold text-gray-300">
            Select Your Star Rating:
          </label>
          <div className="flex justify-center">
            <StarRating
              rating={rating}
              interactive
              onChange={setRating}
              size="lg"
            />
          </div>
          <p className="text-xs text-blue-400 font-bold">
            {rating === 5 && '⭐⭐⭐⭐⭐ Exceptional Code & Quality'}
            {rating === 4 && '⭐⭐⭐⭐ Great Project & Clean Design'}
            {rating === 3 && '⭐⭐⭐ Good, met expectations'}
            {rating === 2 && '⭐⭐ Needs improvements'}
            {rating === 1 && '⭐ Poor experience'}
          </p>
        </div>

        {/* Review Comment text */}
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1.5 flex items-center justify-between">
            <span>Your Experience & Feedback:</span>
            <span className="text-[11px] text-gray-500">{comment.length} chars</span>
          </label>
          <textarea
            required
            rows={4}
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Share your thoughts about the code structure, setup documentation, responsiveness, and how it helped your workflow..."
            className="w-full p-3 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-xs font-semibold rounded-lg transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{existingReview ? 'Update Review' : 'Submit Verified Review'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
