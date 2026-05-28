/**
 * loading.tsx — Skeleton saat dashboard sedang load
 * Next.js otomatis tampilkan ini saat page.tsx masih fetching
 */

export default function DashboardLoading() {
  return (
    <div className="flex flex-col gap-8 animate-pulse">
      {/* Header skeleton */}
      <div>
        <div className="h-7 w-40 bg-muted rounded-lg" />
        <div className="h-4 w-64 bg-muted rounded-lg mt-2" />
      </div>

      {/* Stats skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-card rounded-2xl border border-border p-6 flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-muted flex-shrink-0" />
            <div className="flex-1">
              <div className="h-3 w-24 bg-muted rounded" />
              <div className="h-7 w-32 bg-muted rounded mt-2" />
              <div className="h-3 w-20 bg-muted rounded mt-2" />
            </div>
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <div className="h-5 w-32 bg-muted rounded" />
        </div>
        <div className="divide-y divide-border">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="px-6 py-4 flex items-center gap-4">
              <div className="h-4 w-12 bg-muted rounded" />
              <div className="h-4 w-32 bg-muted rounded" />
              <div className="h-4 w-48 bg-muted rounded hidden md:block" />
              <div className="ml-auto h-4 w-20 bg-muted rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
