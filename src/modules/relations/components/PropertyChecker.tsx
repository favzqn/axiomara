import { useState } from 'react'
import { useRelationsStore } from '@/modules/relations/store'
import { CheckCircle, XCircle, ChevronDown, ChevronRight, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

const propertyLabels: Record<string, string> = {
  reflexive: 'Reflexive',
  symmetric: 'Symmetric',
  antisymmetric: 'Antisymmetric',
  transitive: 'Transitive',
  equivalence: 'Equivalence Relation',
  partialOrder: 'Partial Order',
}

const propertyDescriptions: Record<string, string> = {
  reflexive: 'Every element is related to itself',
  symmetric: 'If a→b, then b→a',
  antisymmetric: 'If a→b and b→a, then a=b',
  transitive: 'If a→b and b→c, then a→c',
  equivalence: 'Reflexive + Symmetric + Transitive',
  partialOrder: 'Reflexive + Antisymmetric + Transitive',
}

export default function PropertyChecker() {
  const properties = useRelationsStore((s) => s.properties)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const invert = useRelationsStore((s) => s.invert)
  const inverseRel = useRelationsStore((s) => s.inverseRel)
  const relation = useRelationsStore((s) => s.relation)

  const toggleExpand = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  if (properties.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
          <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
          Property Analysis
        </h3>
        <div className="text-xs text-muted-foreground py-8 text-center">Build a relation to analyze properties</div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-3">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
        <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
        Property Analysis
      </h3>

      <div className="space-y-1">
        {properties.map((p) => (
          <div key={p.property} className="rounded-md border border-border bg-background">
            <button
              className="flex items-center gap-2 w-full px-3 py-2 text-left"
              onClick={() => toggleExpand(p.property)}
            >
              {p.holds ? (
                <CheckCircle className="size-4 shrink-0 text-emerald-500" />
              ) : (
                <XCircle className="size-4 shrink-0 text-red-500" />
              )}
              <span className="text-sm font-medium text-foreground flex-1">
                {propertyLabels[p.property]}
              </span>
              <span className="text-[10px] text-muted-foreground hidden sm:inline">
                {propertyDescriptions[p.property]}
              </span>
              {expanded[p.property] ? (
                <ChevronDown className="size-3.5 text-muted-foreground" />
              ) : (
                <ChevronRight className="size-3.5 text-muted-foreground" />
              )}
            </button>
            {expanded[p.property] && (
              <div className="px-3 pb-3 pt-0 text-xs text-muted-foreground leading-relaxed border-t border-border mx-3 pb-2">
                {p.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {relation && (
          <Button variant="outline" size="sm" className="flex-1 h-8 text-xs" onClick={invert}>
            Invert (R⁻¹)
          </Button>
        )}
      </div>

      {inverseRel && relation && (
        <div className="rounded-md border border-border bg-background px-3 py-2 text-xs font-mono text-muted-foreground">
          <span className="font-semibold text-foreground">R⁻¹ = </span>
          {'{' + inverseRel.elements.map(([a, b]) => `(${a},${b})`).join(', ') + '}'}
        </div>
      )}
    </div>
  )
}
