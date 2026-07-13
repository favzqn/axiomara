import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { useInclusionExclusionStore } from '@/modules/inclusion-exclusion/store'
import { Hash } from 'lucide-react'

export default function DivisibleCounter() {
  const {
    divN, divisors, divisibleResult,
    setDivN, setDivisors, calcDivisible,
  } = useInclusionExclusionStore()

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Hash className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Divisibility Counter
        </h2>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Count integers 1..N divisible by any of:</label>
          <Input type="number" min={1} value={divN}
            onChange={(e) => setDivN(Math.max(1, parseInt(e.target.value, 10) || 1))}
            className="h-9 text-sm" placeholder="N" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Divisors (comma-separated)</label>
          <Input value={divisors}
            onChange={(e) => setDivisors(e.target.value)}
            className="h-9 text-sm" placeholder="3, 5" />
        </div>

        <Button onClick={calcDivisible} size="sm" className="w-full">Count</Button>

        {divisibleResult && (
          <div className="space-y-3">
            <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">Result</span>
              <p className="mt-1 text-lg font-bold text-emerald-900 dark:text-emerald-100">
                {divisibleResult.count} integers divisible by at least one of the given divisors
              </p>
            </div>

            <div className="rounded-md border border-border bg-background px-4 py-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Inclusion-Exclusion Steps</span>
              <div className="mt-2 space-y-1">
                {divisibleResult.terms.map((t, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-mono">
                    <span className={t.sign > 0 ? 'text-emerald-600' : 'text-red-500'}>
                      {t.sign > 0 ? '+' : '−'}
                    </span>
                    <span className="text-foreground">{t.description}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-1 mt-1">
                  <KaTeXRenderer math={`\\text{Total} = ${divisibleResult.count}`} display />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
