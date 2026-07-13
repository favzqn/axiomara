import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { useInclusionExclusionStore } from '@/modules/inclusion-exclusion/store'
import { Layers } from 'lucide-react'

export default function Calculator() {
  const {
    setA, setB, setC,
    intersectionAB, intersectionAC, intersectionBC, intersectionABC,
    twoSetResult, threeSetResult,
    setSetA, setSetB, setSetC,
    setIntersectionAB, setIntersectionAC, setIntersectionBC, setIntersectionABC,
    calcTwoSet, calcThreeSet,
  } = useInclusionExclusionStore()

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Layers className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Inclusion-Exclusion Calculator
        </h2>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">|A|</label>
            <Input type="number" min={0} value={setA} onChange={(e) => setSetA(Math.max(0, parseInt(e.target.value, 10) || 0))} className="h-8 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">|B|</label>
            <Input type="number" min={0} value={setB} onChange={(e) => setSetB(Math.max(0, parseInt(e.target.value, 10) || 0))} className="h-8 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">|C|</label>
            <Input type="number" min={0} value={setC} onChange={(e) => setSetC(Math.max(0, parseInt(e.target.value, 10) || 0))} className="h-8 text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">|A ∩ B|</label>
            <Input type="number" min={0} value={intersectionAB} onChange={(e) => setIntersectionAB(Math.max(0, parseInt(e.target.value, 10) || 0))} className="h-8 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">|A ∩ C|</label>
            <Input type="number" min={0} value={intersectionAC} onChange={(e) => setIntersectionAC(Math.max(0, parseInt(e.target.value, 10) || 0))} className="h-8 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">|B ∩ C|</label>
            <Input type="number" min={0} value={intersectionBC} onChange={(e) => setIntersectionBC(Math.max(0, parseInt(e.target.value, 10) || 0))} className="h-8 text-sm" />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">|A ∩ B ∩ C|</label>
          <Input type="number" min={0} value={intersectionABC} onChange={(e) => setIntersectionABC(Math.max(0, parseInt(e.target.value, 10) || 0))} className="h-8 text-sm" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button onClick={calcTwoSet} size="sm" variant="outline">2-Set Calculation</Button>
          <Button onClick={calcThreeSet} size="sm" variant="outline">3-Set Calculation</Button>
        </div>

        {twoSetResult !== null && (
          <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950">
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">2-Set Result</span>
            <div className="mt-1.5">
              <KaTeXRenderer math={`|A \\cup B| = ${setA} + ${setB} - ${intersectionAB} = ${twoSetResult}`} display />
            </div>
            <p className="mt-1 text-lg font-bold text-emerald-900 dark:text-emerald-100">{twoSetResult}</p>
          </div>
        )}

        {threeSetResult !== null && (
          <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950">
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">3-Set Result</span>
            <div className="mt-1.5">
              <KaTeXRenderer
                math={`|A \\cup B \\cup C| = ${setA}+${setB}+${setC}-${intersectionAB}-${intersectionAC}-${intersectionBC}+${intersectionABC} = ${threeSetResult}`}
                display
              />
            </div>
            <p className="mt-1 text-lg font-bold text-emerald-900 dark:text-emerald-100">{threeSetResult}</p>
          </div>
        )}
      </div>
    </div>
  )
}
