export default function PageLoader() {
  return (
    <div className="flex h-full items-center justify-center py-24">
      <div className="flex flex-col items-center gap-3">
        <div className="size-8 animate-spin rounded-full border-4 border-border border-t-emerald-600" />
        <span className="text-sm text-muted-foreground">Loading...</span>
      </div>
    </div>
  )
}
