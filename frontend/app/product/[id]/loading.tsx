export default function Loading() {
  return (
    <div className="mx-auto max-w-[96rem] p-4 sm:p-6 lg:p-8">
      {/* Back Button Skeleton */}
      <div className="h-6 w-40 bg-gray-200 rounded mb-6 animate-pulse" />

      {/* Product Detail Skeleton */}
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          {/* Image Skeleton */}
          <div className="bg-gray-200 rounded-lg h-64 sm:h-96 lg:h-[500px] animate-pulse" />

          {/* Details Skeleton */}
          <div className="flex flex-col space-y-6">
            <div className="h-8 bg-gray-200 rounded w-24 animate-pulse" />
            <div className="h-12 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 bg-gray-200 rounded w-32 animate-pulse" />
            <div className="h-16 bg-gray-200 rounded w-48 animate-pulse" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
            </div>
            <div className="h-10 bg-gray-200 rounded w-40 animate-pulse" />
            <div className="h-14 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
