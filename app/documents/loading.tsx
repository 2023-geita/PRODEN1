import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function DocumentsLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-100 to-gray-200 relative flex flex-col">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-32 w-96 h-96 bg-gradient-to-r from-black/10 to-gray-800/15 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-32 w-[500px] h-[500px] bg-gradient-to-r from-gray-900/8 to-black/12 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-gray-600/10 to-gray-800/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 h-14 sm:h-16 bg-white/30 backdrop-blur-md border-b border-gray-300/30 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
          <Skeleton className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg" />
          <div className="min-w-0 flex-1">
            <Skeleton className="h-5 w-32 sm:w-48 mb-1" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-16 rounded-full" />
              <Skeleton className="h-4 w-20 hidden sm:block" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          <Skeleton className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg hidden sm:block" />
          <Skeleton className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg" />
          <Skeleton className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg" />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 relative z-10 overflow-y-auto">
        <div className="p-4 lg:p-6 pb-8">
          <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10">
            <CardHeader className="pb-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-6 w-6" />
                  <Skeleton className="h-6 w-48" />
                </div>
                <Skeleton className="h-9 w-32" />
              </div>

              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <Skeleton className="flex-1 h-10" />
                <div className="flex gap-2">
                  <Skeleton className="h-10 w-32" />
                  <Skeleton className="h-10 w-32" />
                  <Skeleton className="h-10 w-32" />
                  <Skeleton className="h-10 w-10" />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                    <Skeleton className="h-3 w-16 mb-2" />
                    <Skeleton className="h-5 w-8" />
                  </div>
                ))}
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="bg-white/40 backdrop-blur-sm rounded-lg border border-gray-200/30 overflow-hidden">
                {/* Table Header */}
                <div className="border-b border-gray-200/50 p-4">
                  <div className="grid grid-cols-9 gap-4">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <Skeleton key={i} className="h-4 w-full" />
                    ))}
                  </div>
                </div>

                {/* Table Rows */}
                <div className="divide-y divide-gray-200/50">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="p-4">
                      <div className="grid grid-cols-9 gap-4 items-center">
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-3 w-16" />
                          <Skeleton className="h-3 w-3/4" />
                        </div>
                        <Skeleton className="h-6 w-16 rounded-full" />
                        <Skeleton className="h-6 w-16 rounded-full" />
                        <div className="space-y-1">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-3 w-16" />
                          <Skeleton className="h-3 w-3/4" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-6 w-6 rounded-full" />
                          <Skeleton className="h-4 w-16" />
                        </div>
                        <div className="space-y-1">
                          <Skeleton className="h-4 w-16" />
                          <Skeleton className="h-3 w-8" />
                        </div>
                        <div className="space-y-1">
                          <Skeleton className="h-4 w-16" />
                          <Skeleton className="h-3 w-12" />
                        </div>
                        <Skeleton className="h-6 w-16 rounded-full" />
                        <div className="flex gap-1">
                          <Skeleton className="h-8 w-8" />
                          <Skeleton className="h-8 w-8" />
                          <Skeleton className="h-8 w-8" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200/30">
                <Skeleton className="h-4 w-48" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-8 w-24" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Loading Indicator */}
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-white via-gray-100 to-gray-200">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute h-full w-full animate-spin rounded-full border-4 border-gray-300 border-t-gray-900" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8 text-gray-900"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M10 15h4" />
              <path d="M10 19h4" />
            </svg>
          </div>
          <p className="text-lg font-medium text-gray-700">Loading documents...</p>
        </div>
      </div>
    </div>
  )
}
