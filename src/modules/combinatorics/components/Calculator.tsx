import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCombinatoricsStore } from '@/modules/combinatorics/store'
import type { OperationType } from '@/modules/combinatorics/types'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { Calculator as CalcIcon, AlertCircle } from 'lucide-react'

const operations: { value: OperationType; label: string; needsR: boolean; needsMultiset: boolean }[] = [
  { value: 'factorial', label: 'Factorial (n!)', needsR: false, needsMultiset: false },
  { value: 'permutation', label: 'Permutation P(n,r)', needsR: true, needsMultiset: false },
  { value: 'combination', label: 'Combination C(n,r)', needsR: true, needsMultiset: false },
  { value: 'multiset', label: 'Multiset Permutation', needsR: false, needsMultiset: true },
  { value: 'combinationRep', label: 'Combination with Repetition', needsR: true, needsMultiset: false },
  { value: 'binomialCoeff', label: 'Binomial Coefficient', needsR: true, needsMultiset: false },
]

export default function Calculator() {
  const {
    n,
    r,
    selectedOp,
    result,
    multisetCounts,
    error,
    setN,
    setR,
    setSelectedOp,
    setMultisetCounts,
    calculate,
  } = useCombinatoricsStore()

  const currentOp = operations.find((o) => o.value === selectedOp)!

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <CalcIcon className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Calculator
        </h2>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Operation</label>
          <select
            value={selectedOp}
            onChange={(e) => setSelectedOp(e.target.value as OperationType)}
            className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm"
          >
            {operations.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
        </div>

        {!currentOp.needsMultiset && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">
                n
              </label>
              <Input
                type="number"
                min={0}
                value={n}
                onChange={(e) => setN(Math.max(0, parseInt(e.target.value, 10) || 0))}
                className="h-9 text-sm"
              />
            </div>
            {currentOp.needsR && (
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  r
                </label>
                <Input
                  type="number"
                  min={0}
                  value={r}
                  onChange={(e) => setR(Math.max(0, parseInt(e.target.value, 10) || 0))}
                  className="h-9 text-sm"
                />
              </div>
            )}
          </div>
        )}

        {currentOp.needsMultiset && (
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Counts (comma-separated)
            </label>
            <textarea
              value={multisetCounts}
              onChange={(e) => setMultisetCounts(e.target.value)}
              placeholder="e.g. 4, 4, 2, 1"
              rows={2}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm resize-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 outline-none"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Sum of counts = total items. Example: MISSISSIPPI → 1,4,4,2
            </p>
          </div>
        )}

        <Button onClick={calculate} className="w-full" size="sm">
          Calculate
        </Button>

        {error && (
          <div className="flex items-center gap-2 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2">
            <AlertCircle className="size-3.5 text-destructive shrink-0" />
            <span className="text-xs text-destructive">{error}</span>
          </div>
        )}

        {result && (
          <div className="space-y-3 pt-1">
            <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                Result
              </span>
              <div className="mt-1.5">
                <KaTeXRenderer math={result.latex} display className="text-sm" />
              </div>
              <p className="mt-2 text-lg font-bold text-emerald-900 dark:text-emerald-100">
                {result.result.toLocaleString('en-US')}
              </p>
            </div>

            <div className="rounded-md border border-border bg-background px-4 py-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Step-by-step
              </span>
              <ol className="mt-2 space-y-1">
                {result.steps.map((step, i) => (
                  <li key={i} className="flex gap-2 text-xs text-foreground">
                    <span className="shrink-0 font-mono text-muted-foreground">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
