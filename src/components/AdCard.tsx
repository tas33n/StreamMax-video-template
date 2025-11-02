export default function AdCard() {
  return (
    <article className="bg-background-surface-1 rounded-md border border-border-moderate">
      {/* Ad Thumbnail */}
      <div className="relative aspect-video overflow-hidden rounded-t-md bg-background-surface-2 flex items-center justify-center">
        <div className="text-center p-4">
          <div className="text-text-tertiary text-sm mb-2">Advertisement</div>
          <div className="text-text-secondary text-xs">
            Ad space available
            <br />
            250x250 minimum
          </div>
        </div>
        
        {/* Sponsored Badge */}
        <div className="absolute top-2 left-2 px-2 py-1 bg-background-surface-2/80 backdrop-blur-sm text-text-tertiary text-xs rounded">
          Sponsored
        </div>
      </div>

      {/* Ad Metadata */}
      <div className="p-3 md:p-4">
        <div className="h-12 md:h-16 flex items-center justify-center text-text-tertiary text-xs">
          Google AdSense Compatible Zone
        </div>
      </div>
    </article>
  );
}
