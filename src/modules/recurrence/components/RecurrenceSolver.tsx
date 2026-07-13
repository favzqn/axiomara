import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { useRecurrenceStore } from '@/modules/recurrence/store'
import { Binary } from 'lucide-react'

export default function RecurrenceSolver() {
  const {
    a1, a2, charResult,
    setA1, setA2, calcCharEq,
  } = useRecurrenceStore()

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Binary className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Characteristic Equation Solver
        </h2>
      </div>

      <div className="space-y-3">
        <div className="rounded-md border border-border bg-background px-4 py-3">
          <p className="text-xs text-muted-foreground mb-1">Given recurrence:</p>
          <KaTeXRenderer math={`a(n) = ${a1} \\cdot a(n-1) + ${a2} \\cdot a(n-2)`} display />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">c₁ (coefficient of a(n−1))</label>
            <Input type="number" value={a1} onChange={(e) => setA1(parseFloat(e.target.value) || 0)} className="h-9 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">c₂ (coefficient of a(n−2))</label>
            <Input type="number" value={a2} onChange={(e) => setA2(parseFloat(e.target.value) || 0)} className="h-9 text-sm" />
          </div>
        </div>

        <Button onClick={calcCharEq} size="sm" className="w-full">Solve Characteristic Equation</Button>

        {charResult && (
          <div className="space-y-3">
            <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">Characteristic Equation</span>
              <div className="mt-1.5">
                <KaTeXRenderer math={charResult.latex} display />
              </div>
            </div>

            <div className="rounded-md border border-border bg-background px-4 py-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Root Type</span>
              <p className="mt-1 text-sm font-medium text-foreground">{charResult.type}</p>
            </div>

            <div className="rounded-md border border-border bg-background px-4 py-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">General Solution</span>
              <p className="mt-1 text-sm font-mono text-foreground">{charResult.formula}</p>
            </div>

            {charResult.roots.length === 2 && (
              <div className="rounded-md border border-border bg-background px-4 py-3">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Roots</span>
                <div className="mt-1 flex gap-4">
                  {charResult.roots.map((r, i) => (
                    <span key={i} className="font-mono text-sm text-foreground">
                      r{i + 1} = {typeof r === 'number' ? r.toFixed(4) : String(r)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
