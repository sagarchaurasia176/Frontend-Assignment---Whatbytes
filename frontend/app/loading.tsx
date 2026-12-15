export default function Loading() {
  return (
    <div className="container mx-auto px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Skeleton */}
        <div className="w-full lg:w-[280px] bg-gray-200 rounded-xl h-[500px] animate-pulse" />

        {/* Main Content Skeleton */}
        <div className="flex-1">
          <div className="mb-6">
            <div className="h-10 bg-gray-200 rounded w-1/3 mb-2 animate-pulse" />
            <div className="h-5 bg-gray-200 rounded w-1/4 animate-pulse" />
          </div>

          {/* Product Grid Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="w-full h-64 bg-gray-200 animate-pulse" />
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
