import { useFunctionsStore } from '@/modules/functions/store'
import { Button } from '@/components/ui/button'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { toLatex, mappingDiagramToLatex } from '@/modules/functions/engine'
import { ShieldCheck, RefreshCcw, ArrowDownUp, Info } from 'lucide-react'

export default function PropertyChecker() {
  const {
    currentFunction,
    properties,
    secondFunctionPairs,
    composedFunction,
    inverseResult,
    setSecondFunctionPairs,
    checkProperties,
    compose,
    invert,
  } = useFunctionsStore()

  if (!currentFunction) return null

  const propIcon = (holds: boolean) => (
    <span
      className={`inline-block size-5 rounded-full text-center text-xs font-bold leading-5 ${
        holds
          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300'
          : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
      }`}
    >
      {holds ? '✓' : '✗'}
    </span>
  )

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
          Properties & Operations
        </h3>
      </div>

      <Button onClick={checkProperties} size="sm" className="w-full" variant="outline">
        <Info className="size-4" />
        Check Properties
      </Button>

      {properties.length > 0 && (
        <div className="space-y-2">
          {properties.map((p) => (
            <div
              key={p.property}
              className={`rounded-md border px-3 py-2 ${
                p.holds
                  ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950'
                  : 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950'
              }`}
            >
              <div className="flex items-center gap-2">
                {propIcon(p.holds)}
                <span className="text-sm font-semibold capitalize">{p.property}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{p.explanation}</p>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Second Function (g) — mappings
        </label>
        <input
          placeholder="e.g. x->1, y->2, z->3"
          value={secondFunctionPairs}
          onChange={(e) => setSecondFunctionPairs(e.target.value)}
          className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm font-mono"
        />
        <Button onClick={compose} size="sm" className="w-full" variant="outline">
          <RefreshCcw className="size-4" />
          Compose g ∘ f
        </Button>
      </div>

      {composedFunction && (
        <div className="rounded-md border border-indigo-200 bg-indigo-50 px-3 py-2 dark:border-indigo-800 dark:bg-indigo-950">
          <div className="text-xs text-indigo-600 dark:text-indigo-400 uppercase tracking-wide mb-1">
            Composed Function
          </div>
          <KaTeXRenderer math={toLatex(composedFunction)} display className="text-sm" />
        </div>
      )}

      <Button onClick={invert} size="sm" className="w-full" variant="outline">
        <ArrowDownUp className="size-4" />
        Inverse Function
      </Button>

      {inverseResult && (
        <div className="rounded-md border border-purple-200 bg-purple-50 px-3 py-2 dark:border-purple-800 dark:bg-purple-950">
          <div className="text-xs text-purple-600 dark:text-purple-400 uppercase tracking-wide mb-1">
            Inverse Function
          </div>
          <KaTeXRenderer math={toLatex(inverseResult)} display className="text-sm" />
          <div className="mt-2">
            <div className="text-xs text-purple-600 dark:text-purple-400 uppercase tracking-wide mb-1">
              Inverse Mapping Diagram
            </div>
            <KaTeXRenderer math={mappingDiagramToLatex(inverseResult)} display className="text-sm" />
          </div>
        </div>
      )}

      {inverseResult === null &&
        currentFunction &&
        properties.some((p) => p.property === 'bijective' && !p.holds) && (
          <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 dark:border-amber-800 dark:bg-amber-950">
            <p className="text-xs text-amber-700 dark:text-amber-300">
              No inverse exists — the function is not bijective. Both injectivity and
              surjectivity are required.
            </p>
          </div>
        )}
    </div>
  )
}
