export default function Loading() {
  return (
    <div className="mx-auto max-w-[96rem] p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:gap-8">
        {/* Sidebar Skeleton */}
        <div className="w-full shrink-0 lg:w-[280px] bg-gray-200 rounded-xl h-72 sm:h-60 lg:h-[500px] animate-pulse" />

        {/* Main Content Skeleton */}
        <div className="min-w-0 flex-1">
          <div className="mb-6">
            <div className="h-10 bg-gray-200 rounded w-1/3 mb-2 animate-pulse" />
            <div className="h-5 bg-gray-200 rounded w-1/4 animate-pulse" />
          </div>

          {/* Product Grid Skeleton */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="w-full h-52 sm:h-64 bg-gray-200 animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-6 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
                  <div className="h-10 bg-gray-200 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
