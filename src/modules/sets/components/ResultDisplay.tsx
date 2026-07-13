import { useSetsStore } from '@/modules/sets/store'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'

export default function ResultDisplay() {
  const { results, clearResults } = useSetsStore()

  if (results.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">Results</h3>
        <p className="text-sm text-muted-foreground">Execute an operation to see results.</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Results</h3>
        <Button variant="ghost" size="icon" className="size-7 text-destructive" onClick={clearResults}>
          <Trash2 className="size-3" />
        </Button>
      </div>
      <div className="space-y-3">
        {results.map((r) => (
          <div key={r.id} className="rounded-md border border-border bg-background px-3 py-2">
            <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              {r.operation.replace(/([A-Z])/g, ' $1').trim()}
            </div>
            <KaTeXRenderer math={r.notation} display className="text-sm" />
          </div>
        ))}
      </div>
    </div>
  )
}
