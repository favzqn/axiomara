import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useFunctionsStore } from '@/modules/functions/store'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { toLatex, getRange } from '@/modules/functions/engine'
import { Blocks, CircleDot } from 'lucide-react'

export default function FunctionBuilder() {
  const {
    domain,
    codomain,
    mappingPairs,
    currentFunction,
    setDomain,
    setCodomain,
    setMappingPairs,
    buildFunction,
  } = useFunctionsStore()

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Blocks className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
          Build Function
        </h3>
      </div>

      <div className="space-y-2">
        <Input
          placeholder="Domain — e.g. 1, 2, 3"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="h-9 text-sm"
        />
        <Input
          placeholder="Codomain — e.g. a, b, c"
          value={codomain}
          onChange={(e) => setCodomain(e.target.value)}
          className="h-9 text-sm"
        />
        <Input
          placeholder="Mappings — e.g. 1->a, 2->b, 3->a"
          value={mappingPairs}
          onChange={(e) => setMappingPairs(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && buildFunction()}
          className="h-9 text-sm font-mono"
        />
        <Button onClick={buildFunction} size="sm" className="w-full">
          <CircleDot className="size-4" />
          Build
        </Button>
      </div>

      {currentFunction && (
        <div className="space-y-3">
          <div className="rounded-md border border-border bg-background px-3 py-2">
            <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Function Definition
            </div>
            <KaTeXRenderer math={toLatex(currentFunction)} display className="text-sm" />
          </div>

          <div className="rounded-md border border-border bg-background px-3 py-2">
            <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Range
            </div>
            <KaTeXRenderer
              math={`\\text{range}(f) = \\{${getRange(currentFunction).join(', ')}\\}`}
              className="text-sm"
            />
          </div>
        </div>
      )}
    </div>
  )
}
