import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { Target } from 'lucide-react'
import { usePigeonholeStore } from '@/modules/pigeonhole/store'

export default function ProblemGenerator() {
  const {
    items,
    containers,
    r,
    result,
    minPigeons,
    generalizedResult,
    setItems,
    setContainers,
    setR,
    check,
    findMin,
    checkGeneralized,
  } = usePigeonholeStore()

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Target className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Problem Generator
        </h2>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">n (items)</label>
            <Input type="number" min={1} value={items}
              onChange={(e) => setItems(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="h-9 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">k (containers)</label>
            <Input type="number" min={1} value={containers}
              onChange={(e) => setContainers(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="h-9 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">r (threshold)</label>
            <Input type="number" min={1} value={r}
              onChange={(e) => setR(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="h-9 text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Button onClick={check} size="sm" variant="outline">Basic Check</Button>
          <Button onClick={findMin} size="sm" variant="outline">Find Min</Button>
          <Button onClick={checkGeneralized} size="sm" variant="outline">Generalized</Button>
        </div>

        {result && (
          <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950">
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">Basic Result</span>
            <div className="mt-1.5">
              <KaTeXRenderer math={`\\lceil ${items} / ${containers} \\rceil = ${result.pigeonholes}`} display />
            </div>
            <Badge variant={result.holds ? 'destructive' : 'outline'} className="mt-2 text-xs">
              {result.holds ? 'Overflow guaranteed' : 'No overflow guaranteed'}
            </Badge>
            <p className="mt-2 text-xs text-foreground">{result.explanation}</p>
          </div>
        )}

        {minPigeons !== null && (
          <div className="rounded-md border border-border bg-background px-4 py-3">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Minimum in largest box</span>
            <div className="mt-1.5">
              <KaTeXRenderer math={`\\lceil ${items} / ${containers} \\rceil = ${minPigeons}`} display />
            </div>
            <p className="mt-1 text-sm font-bold text-foreground">{minPigeons} items must share a container</p>
          </div>
        )}

        {generalizedResult !== null && (
          <div className="rounded-md border border-border bg-background px-4 py-3">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Generalized Check</span>
            <div className="mt-1.5">
              <KaTeXRenderer math={`${items} \\geq ${containers}(${r}-1) + 1 = ${containers * (r - 1) + 1} \\;\\Rightarrow\\; ${generalizedResult ? '\\text{Yes}' : '\\text{No}'}`} display />
            </div>
            <Badge variant={generalizedResult ? 'default' : 'outline'} className="mt-2 text-xs">
              {generalizedResult
                ? `At least one container has ≥ ${r} items`
                : `Not enough items to guarantee ≥ ${r} per container`}
            </Badge>
          </div>
        )}
      </div>
    </div>
  )
}
