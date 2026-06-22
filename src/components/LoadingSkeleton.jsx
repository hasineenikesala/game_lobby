import React from 'react';

export const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
  const CardSkeleton = () => (
    <div className="bg-bg-card rounded-2xl overflow-hidden border border-border-custom animate-pulse flex flex-col h-[380px]">
      {/* Cover Image Placeholder */}
      <div className="h-48 w-full bg-bg-secondary/60" />
      
      {/* Content Placeholder */}
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          {/* Title Placeholder */}
          <div className="h-5 bg-bg-secondary/60 rounded-md w-3/4 mb-3" />
          
          {/* Metadata/Tags Placeholder */}
          <div className="flex gap-2 mb-4">
            <div className="h-4 bg-bg-secondary/60 rounded-md w-16" />
            <div className="h-4 bg-bg-secondary/60 rounded-md w-12" />
          </div>
        </div>
        
        {/* Price and Action Placeholder */}
        <div className="flex justify-between items-center mt-auto">
          <div className="h-6 bg-bg-secondary/60 rounded-md w-20" />
          <div className="h-8 bg-bg-secondary/60 rounded-md w-24" />
        </div>
      </div>
    </div>
  );

  const StoreGridSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, idx) => (
        <CardSkeleton key={idx} />
      ))}
    </div>
  );

  const DetailsSkeleton = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
      {/* Left Column: Cover & Screenshots */}
      <div className="lg:col-span-7 space-y-4">
        <div className="aspect-video w-full bg-bg-card rounded-2xl border border-border-custom" />
        <div className="grid grid-cols-3 gap-3">
          <div className="aspect-video bg-bg-card rounded-xl border border-border-custom" />
          <div className="aspect-video bg-bg-card rounded-xl border border-border-custom" />
          <div className="aspect-video bg-bg-card rounded-xl border border-border-custom" />
        </div>
      </div>
      
      {/* Right Column: Game Info */}
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-3">
          <div className="h-10 bg-bg-card rounded-md w-3/4" />
          <div className="h-4 bg-bg-card rounded-md w-1/4" />
        </div>
        <div className="h-24 bg-bg-card rounded-md w-full" />
        <div className="h-10 bg-bg-card rounded-md w-1/3" />
        <div className="h-12 bg-bg-card rounded-md w-full" />
      </div>
    </div>
  );

  if (type === 'store') return <StoreGridSkeleton />;
  if (type === 'details') return <DetailsSkeleton />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
      {Array.from({ length: count }).map((_, idx) => (
        <CardSkeleton key={idx} />
      ))}
    </div>
  );
};
export default LoadingSkeleton;
