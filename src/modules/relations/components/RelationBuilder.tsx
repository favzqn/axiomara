import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useRelationsStore } from '@/modules/relations/store'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { Plus, Network, Shuffle } from 'lucide-react'

const quickRelations: { label: string; pairs: string; desc: string }[] = [
  { label: 'Identity', pairs: '(1,1),(2,2),(3,3)', desc: 'a R a for all a' },
  { label: 'Total', pairs: '(1,1),(1,2),(1,3),(2,1),(2,2),(2,3),(3,1),(3,2),(3,3)', desc: 'All pairs' },
  { label: 'Cycle', pairs: '(1,2),(2,3),(3,1)', desc: '1→2→3→1' },
  { label: 'Chain', pairs: '(1,2),(2,3)', desc: '1→2→3' },
  { label: 'Equivalence', pairs: '(1,1),(2,2),(3,3),(1,2),(2,1)', desc: 'Ref+Sym+Trans' },
  { label: 'Partial Order', pairs: '(1,1),(2,2),(3,3),(1,2),(1,3)', desc: 'Ref+Antisym+Trans' },
]

export default function RelationBuilder() {
  const {
    universe, pairs, relation, setUniverse, setPairs, buildRelation,
  } = useRelationsStore()
  const error = useRelationsStore((s) => s.error)

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
        <Network className="size-4 text-emerald-600 dark:text-emerald-400" />
        Build Relation
      </h3>

      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground">Universe (elements)</label>
        <Input
          placeholder="1, 2, 3, 4"
          value={universe}
          onChange={(e) => setUniverse(e.target.value)}
          className="h-9 text-sm font-mono"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground">Ordered Pairs</label>
        <Input
          placeholder="(1,2), (2,3), (3,1)"
          value={pairs}
          onChange={(e) => setPairs(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && buildRelation()}
          className="h-9 text-sm font-mono"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
          <Shuffle className="size-3" />
          Quick add
        </label>
        <div className="flex flex-wrap gap-1.5">
          {quickRelations.map((qr) => (
            <Button
              key={qr.label}
              variant="outline"
              size="sm"
              className="h-7 text-xs px-2"
              title={qr.desc}
              onClick={() => setPairs(qr.pairs)}
            >
              {qr.label}
            </Button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </div>
      )}

      <Button onClick={buildRelation} size="sm" className="w-full">
        <Plus className="size-4" />
        Build Relation
      </Button>

      {relation && (
        <div className="rounded-md border border-border bg-background px-4 py-3 space-y-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">R =</span>
          <div className="text-sm overflow-x-auto">
            <KaTeXRenderer math={`R = ${(() => {
              const pairs = relation.elements.map(([a, b]) => `(${a}, ${b})`).join(', ')
              return pairs ? `\\{${pairs}\\}` : '\\emptyset'
            })()}`} display />
          </div>
          <div className="text-xs text-muted-foreground space-y-0.5">
            <p>
              Domain = {'{'}{([...new Set(relation.elements.map(([a]) => a))].join(', '))}{'}, '}
              Range = {'{'}{([...new Set(relation.elements.map(([, b]) => b))].join(', '))}{'}'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
