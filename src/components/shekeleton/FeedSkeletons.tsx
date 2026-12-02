// Skeletons for the news feed pages, shaped like the real (green) components.

export const FeedFilterSkeleton = () => (
  <div
    aria-hidden="true"
    className="leaf-card grid grid-cols-1 gap-3 p-3 sm:grid-cols-[1fr_220px]"
  >
    <div className="skeleton h-12 rounded-xl" />
    <div className="skeleton h-12 rounded-xl" />
  </div>
);

export const FeedPostSkeleton = () => (
  <div aria-hidden="true" className="leaf-card mx-auto mb-6 p-4 sm:p-6">
    {/* author */}
    <div className="flex items-center gap-4">
      <div className="skeleton size-12 rounded-full" />
      <div className="space-y-2">
        <div className="skeleton h-4 w-36" />
        <div className="skeleton h-3 w-24" />
      </div>
    </div>
    {/* title, category, text */}
    <div className="mt-5 space-y-3">
      <div className="skeleton h-5 w-3/4" />
      <div className="skeleton h-5 w-20 rounded-full" />
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-5/6" />
    </div>
    {/* photo */}
    <div className="skeleton mt-4 h-[300px] w-full rounded-lg" />
    {/* actions */}
    <div className="mt-4 flex items-center justify-between">
      <div className="flex gap-4">
        <div className="skeleton h-6 w-12" />
        <div className="skeleton h-6 w-12" />
      </div>
      <div className="skeleton h-6 w-24" />
    </div>
  </div>
);

export const FeedPostsSkeleton = ({ count = 3 }: { count?: number }) => (
  <div role="status" aria-label="Loading posts">
    {Array.from({ length: count }).map((_, idx) => (
      <FeedPostSkeleton key={idx} />
    ))}
  </div>
);

export const PremiumPromoSkeleton = () => (
  <div aria-hidden="true" className="skeleton h-56 rounded-2xl" />
);
