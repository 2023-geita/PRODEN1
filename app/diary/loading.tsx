export default function DiaryLoading() {
  return (
    <div className="h-screen bg-gradient-to-br from-white via-gray-100 to-gray-200 overflow-hidden relative flex flex-col">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-32 w-96 h-96 bg-gradient-to-r from-black/10 to-gray-800/15 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-32 w-[500px] h-[500px] bg-gradient-to-r from-gray-900/8 to-black/12 rounded-full blur-3xl" />
      </div>

      {/* Header Skeleton */}
      <header className="flex-shrink-0 h-16 bg-white/30 backdrop-blur-md border-b border-gray-300/30 flex items-center justify-between px-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className="h-8 w-8 bg-gray-300 rounded animate-pulse" />
          <div className="text-center">
            <div className="h-6 w-16 bg-gray-300 rounded animate-pulse mb-1" />
            <div className="h-4 w-12 bg-gray-300 rounded animate-pulse mb-1" />
            <div className="h-5 w-14 bg-gray-300 rounded animate-pulse" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="h-10 w-64 bg-gray-300 rounded animate-pulse" />
          <div className="h-8 w-32 bg-gray-300 rounded animate-pulse" />
          <div className="flex gap-2">
            <div className="h-8 w-8 bg-gray-300 rounded animate-pulse" />
            <div className="h-8 w-8 bg-gray-300 rounded animate-pulse" />
          </div>
          <div className="flex gap-2">
            <div className="h-8 w-8 bg-gray-300 rounded animate-pulse" />
            <div className="h-8 w-8 bg-gray-300 rounded animate-pulse" />
          </div>
        </div>
      </header>

      {/* Main Content Skeleton */}
      <div className="flex-1 overflow-hidden relative z-10">
        <div className="h-full flex">
          {/* Calendar Grid Skeleton */}
          <div className="flex-1 overflow-auto">
            <div className="min-w-[1200px]">
              {/* Days Header Skeleton */}
              <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 z-20">
                <div className="flex">
                  <div className="w-24 p-4 border-r border-gray-200"></div>
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="flex-1 p-4 text-center border-r border-gray-200">
                      <div className="h-4 w-16 bg-gray-300 rounded animate-pulse mb-1" />
                      <div className="h-8 w-8 bg-gray-300 rounded-full animate-pulse mx-auto" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Time Grid Skeleton */}
              <div className="relative">
                {Array.from({ length: 13 }).map((_, timeIndex) => (
                  <div key={timeIndex} className="flex border-b border-gray-100">
                    {/* Time Label Skeleton */}
                    <div className="w-24 p-2 text-right border-r border-gray-200">
                      <div className="h-4 w-12 bg-gray-300 rounded animate-pulse ml-auto" />
                    </div>

                    {/* Day Columns Skeleton */}
                    {Array.from({ length: 7 }).map((_, dayIndex) => (
                      <div key={dayIndex} className="flex-1 h-16 border-r border-gray-100 relative p-2">
                        {/* Random event blocks */}
                        {Math.random() > 0.7 && (
                          <div className="h-12 bg-gray-200 rounded animate-pulse border-l-4 border-gray-400" />
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="w-80 bg-white/25 backdrop-blur-md border-l border-gray-300/25 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="h-6 w-32 bg-gray-300 rounded animate-pulse mb-2" />
              <div className="space-y-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="h-4 w-20 bg-gray-300 rounded animate-pulse" />
                    <div className="h-4 w-8 bg-gray-300 rounded animate-pulse" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 p-4">
              <div className="space-y-4">
                {/* AI Insights Skeleton */}
                <div className="bg-gradient-to-r from-blue-50/80 to-purple-50/80 border border-blue-200/30 rounded-lg p-4">
                  <div className="h-5 w-24 bg-gray-300 rounded animate-pulse mb-3" />
                  <div className="space-y-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="h-3 w-3 bg-gray-300 rounded animate-pulse" />
                        <div className="h-3 w-32 bg-gray-300 rounded animate-pulse" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Events Skeleton */}
                <div>
                  <div className="h-5 w-28 bg-gray-300 rounded animate-pulse mb-3" />
                  <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="p-3 rounded-lg bg-white/50 border-l-4 border-gray-300">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="h-3 w-3 bg-gray-300 rounded animate-pulse" />
                          <div className="h-3 w-20 bg-gray-300 rounded animate-pulse" />
                        </div>
                        <div className="h-4 w-24 bg-gray-300 rounded animate-pulse mb-1" />
                        <div className="h-3 w-32 bg-gray-300 rounded animate-pulse" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats Skeleton */}
                <div className="bg-white/50 rounded-lg p-4">
                  <div className="h-5 w-28 bg-gray-300 rounded animate-pulse mb-3" />
                  <div className="grid grid-cols-2 gap-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="text-center">
                        <div className="h-6 w-8 bg-gray-300 rounded animate-pulse mx-auto mb-1" />
                        <div className="h-3 w-12 bg-gray-300 rounded animate-pulse mx-auto" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Add Button Skeleton */}
      <div className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gray-300 animate-pulse shadow-lg z-30" />
    </div>
  )
}
