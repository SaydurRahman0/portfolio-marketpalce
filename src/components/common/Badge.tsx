import React from 'react';
import { OrderStatus, PaymentStatus } from '../../types';

interface BadgeProps {
  status?: OrderStatus | PaymentStatus | string;
  variant?: 'order' | 'payment' | 'project' | 'category' | 'featured';
  className?: string;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ status, variant = 'order', className = '', children }) => {
  if (children) {
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${className}`}
      >
        {children}
      </span>
    );
  }

  // Order status styling
  if (variant === 'order') {
    switch (status) {
      case 'PENDING_PAYMENT':
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 ${className}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5 animate-pulse"></span>
            Pending Payment
          </span>
        );
      case 'PAYMENT_SUBMITTED':
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20 ${className}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mr-1.5"></span>
            Payment Submitted
          </span>
        );
      case 'PAYMENT_VERIFIED':
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 ${className}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mr-1.5"></span>
            Payment Verified
          </span>
        );
      case 'PROCESSING':
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20 ${className}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mr-1.5 animate-spin"></span>
            Processing Delivery
          </span>
        );
      case 'COMPLETED':
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 ${className}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
            Completed & Delivered
          </span>
        );
      case 'CANCELLED':
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20 ${className}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mr-1.5"></span>
            Cancelled
          </span>
        );
      case 'REFUNDED':
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-500/10 text-slate-400 border border-slate-500/20 ${className}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1.5"></span>
            Refunded
          </span>
        );
      default:
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 ${className}`}
          >
            {status}
          </span>
        );
    }
  }

  // Payment status styling
  if (variant === 'payment') {
    switch (status) {
      case 'VERIFIED':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            Verified
          </span>
        );
      case 'SUBMITTED':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30">
            Submitted
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30">
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            Pending
          </span>
        );
    }
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 ${className}`}
    >
      {status}
    </span>
  );
};
