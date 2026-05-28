export default function OrdersLoading() {
  return (
    <div className="flex flex-col gap-6 animate-pulse">
      <div>
        <div className="h-7 w-36 bg-muted rounded-lg" />
        <div className="h-4 w-48 bg-muted rounded mt-2" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[1, 2].map(i => (
          <div key={i} className="bg-white dark:bg-card rounded-2xl border border-border p-5">
            <div className="h-3 w-28 bg-muted rounded" />
            <div className="h-7 w-36 bg-muted rounded mt-2" />
            <div className="h-3 w-16 bg-muted rounded mt-1.5" />
          </div>
        ))}
      </div>
      <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
        <div className="bg-muted/30 px-5 py-3 flex gap-6">
          {[1,2,3,4,5].map(i => <div key={i} className="h-3 w-16 bg-muted rounded" />)}
        </div>
        <div className="divide-y divide-border">
          {[1,2,3,4,5,6,7].map(i => (
            <div key={i} className="px-5 py-4 flex items-center gap-6">
              <div className="h-3 w-10 bg-muted rounded" />
              <div className="h-4 w-28 bg-muted rounded" />
              <div className="h-3 w-24 bg-muted rounded" />
              <div className="h-3 w-32 bg-muted rounded hidden lg:block" />
              <div className="ml-auto h-4 w-20 bg-muted rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
