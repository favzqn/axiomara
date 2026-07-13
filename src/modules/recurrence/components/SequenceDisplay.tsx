import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useRecurrenceStore } from '@/modules/recurrence/store'
import { List } from 'lucide-react'

export default function SequenceDisplay() {
  const {
    iterRelation, iterInitial, iterN, iterSteps,
    setIterRelation, setIterInitial, setIterN, calcIter,
  } = useRecurrenceStore()

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <List className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Sequence by Iteration
        </h2>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Relation (e.g. a(n) = a(n−1) + a(n−2))</label>
          <Input value={iterRelation} onChange={(e) => setIterRelation(e.target.value)} className="h-9 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Initial values (comma-separated)</label>
          <Input value={iterInitial} onChange={(e) => setIterInitial(e.target.value)} className="h-9 text-sm" placeholder="0, 1" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Compute up to n =</label>
          <Input type="number" min={0} value={iterN} onChange={(e) => setIterN(Math.max(0, parseInt(e.target.value, 10) || 0))} className="h-9 text-sm" />
        </div>

        <Button onClick={calcIter} size="sm" className="w-full">Compute Sequence</Button>

        {iterSteps.length > 0 && (
          <div className="rounded-md border border-border bg-background px-4 py-3">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Computed Values</span>
            <div className="mt-2 flex flex-wrap gap-1">
              {iterSteps.map((s, i) => (
                <span
                  key={i}
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    i >= iterSteps.length - 5
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 font-bold'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  a({i})={s.value}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
