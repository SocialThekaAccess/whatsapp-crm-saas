import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-10 h-10', xl: 'w-16 h-16' };

const Loader = ({ size = 'md', fullScreen = false, label, className }) => {
  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <Loader2 className={cn('animate-spin text-brand-600', sizes[size])} />
      {label && <p className="text-sm text-surface-500">{label}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm animate-fade-in">
        {spinner}
      </div>
    );
  }

  return <div className={cn('flex items-center justify-center p-6', className)}>{spinner}</div>;
};

// Skeleton loader for cards
export const SkeletonCard = ({ className }) => (
  <div className={cn('skeleton h-32 rounded-xl', className)} />
);

export const SkeletonRow = ({ className }) => (
  <div className={cn('skeleton h-4 rounded', className)} />
);

export const SkeletonPage = () => (
  <div className="space-y-4">
    <div className="skeleton h-8 w-48 rounded" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
    </div>
    <div className="skeleton h-64 rounded-xl" />
  </div>
);

export default Loader;
