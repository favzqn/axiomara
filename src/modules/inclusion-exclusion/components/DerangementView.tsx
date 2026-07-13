import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { useInclusionExclusionStore } from '@/modules/inclusion-exclusion/store'
import { RefreshCw } from 'lucide-react'

export default function DerangementView() {
  const { derN, derSteps, setDerN, calcDerangements } = useInclusionExclusionStore()

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <RefreshCw className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Derangements
        </h2>
      </div>

      <div className="space-y-3">
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="mb-1 block text-xs font-medium text-muted-foreground">n (items)</label>
            <Input type="number" min={0} max={15} value={derN}
              onChange={(e) => setDerN(Math.min(15, Math.max(0, parseInt(e.target.value, 10) || 0)))}
              className="h-9 text-sm" />
          </div>
          <Button onClick={calcDerangements} size="sm">Compute</Button>
        </div>

        <div className="rounded-md border border-border bg-background px-4 py-3">
          <KaTeXRenderer math="D_n = (n-1)(D_{n-1} + D_{n-2})" display />
          <p className="mt-1 text-xs text-muted-foreground">
            <KaTeXRenderer math="D_0 = 1, \quad D_1 = 0" />
          </p>
        </div>

        {derSteps.length > 0 && (
          <div className="space-y-1">
            {derSteps.map((_s, i) => (
              <div
                key={i}
                className={`flex items-center gap-2 rounded px-3 py-1.5 text-xs font-mono ${
                  i === derSteps.length - 1
                    ? 'border border-emerald-300 bg-emerald-50 dark:bg-emerald-950 dark:border-emerald-800 font-bold'
                    : 'bg-muted/50'
                }`}
              >
                <span className="text-muted-foreground">D({i})</span>
                <span className="text-foreground">=</span>
                <span className="text-emerald-700 dark:text-emerald-300">{derSteps[i].value}</span>
              </div>
            ))}
          </div>
        )}

        {derSteps.length > 0 && (
          <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950">
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">Result</span>
            <p className="mt-1 text-lg font-bold text-emerald-900 dark:text-emerald-100">
              !{derN} = {derSteps[derSteps.length - 1].value}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Probability of derangement ≈ {(derSteps[derSteps.length - 1].value / factorial(derN)).toFixed(4)} (→ 1/e ≈ 0.3679)
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function factorial(n: number): number {
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}
