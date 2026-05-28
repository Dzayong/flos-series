export default function ProductsLoading() {
  return (
    <div className="flex flex-col gap-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-7 w-48 bg-muted rounded-lg" />
          <div className="h-4 w-32 bg-muted rounded mt-2" />
        </div>
        <div className="h-9 w-36 bg-muted rounded-xl" />
      </div>
      <div className="h-10 bg-muted rounded-xl" />
      <div className="bg-white dark:bg-card rounded-2xl border border-border overflow-hidden">
        <div className="bg-muted/30 px-4 py-3 grid grid-cols-6 gap-4">
          {[1,2,3,4,5,6].map(i => <div key={i} className="h-3 bg-muted rounded" />)}
        </div>
        <div className="divide-y divide-border">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="px-4 py-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-muted flex-shrink-0" />
              <div className="flex-1">
                <div className="h-4 w-40 bg-muted rounded" />
                <div className="h-3 w-56 bg-muted rounded mt-1.5" />
              </div>
              <div className="h-6 w-8 bg-muted rounded-full" />
              <div className="h-4 w-20 bg-muted rounded" />
              <div className="h-6 w-16 bg-muted rounded-full" />
              <div className="flex gap-1 ml-auto">
                <div className="h-8 w-8 bg-muted rounded-xl" />
                <div className="h-8 w-8 bg-muted rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
