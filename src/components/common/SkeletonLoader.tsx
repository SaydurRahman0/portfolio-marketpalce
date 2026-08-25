import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-5 overflow-hidden animate-pulse space-y-4">
      <div className="h-44 bg-white/5 rounded-xl w-full" />
      <div className="space-y-2">
        <div className="h-5 bg-white/5 rounded-md w-3/4" />
        <div className="h-3.5 bg-white/5 rounded-md w-full" />
        <div className="h-3.5 bg-white/5 rounded-md w-4/5" />
      </div>
      <div className="flex gap-2 pt-2">
        <div className="h-6 bg-white/5 rounded-full w-16" />
        <div className="h-6 bg-white/5 rounded-full w-14" />
        <div className="h-6 bg-white/5 rounded-full w-20" />
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div className="h-6 bg-white/5 rounded-md w-24" />
        <div className="h-8 bg-white/5 rounded-lg w-28" />
      </div>
    </div>
  );
};

export const SkeletonTable: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden animate-pulse">
      <div className="h-12 bg-white/5 border-b border-white/10" />
      <div className="divide-y divide-white/5">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="p-4 flex items-center justify-between gap-4">
            <div className="h-4 bg-white/5 rounded w-1/4" />
            <div className="h-4 bg-white/5 rounded w-1/6" />
            <div className="h-4 bg-white/5 rounded w-1/6" />
            <div className="h-6 bg-white/5 rounded-full w-20" />
            <div className="h-8 bg-white/5 rounded-lg w-24" />
          </div>
        ))}
      </div>
    </div>
  );
};

