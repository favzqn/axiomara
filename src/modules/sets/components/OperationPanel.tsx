import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useSetsStore } from '@/modules/sets/store'
import type { SetOperation } from '@/modules/sets/types'

const operations: { value: SetOperation; label: string; needs: number }[] = [
  { value: 'union', label: 'Union (A ∪ B)', needs: 2 },
  { value: 'intersection', label: 'Intersection (A ∩ B)', needs: 2 },
  { value: 'difference', label: 'Difference (A \\ B)', needs: 2 },
  { value: 'complement', label: 'Complement (A̅)', needs: 1 },
  { value: 'powerSet', label: 'Power Set (P(A))', needs: 1 },
  { value: 'cartesianProduct', label: 'Cartesian Product (A × B)', needs: 2 },
]

export default function OperationPanel() {
  const { namedSets, performOp } = useSetsStore()
  const [op, setOp] = useState<SetOperation>('union')
  const [selected, setSelected] = useState<string[]>([])

  const currentOp = operations.find((o) => o.value === op)!
  const canRun = selected.length >= currentOp.needs && namedSets.length >= currentOp.needs

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= currentOp.needs) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Operation</h3>
      <select
        value={op}
        onChange={(e) => { setOp(e.target.value as SetOperation); setSelected([]) }}
        className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm"
      >
        {operations.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <div>
        <p className="mb-2 text-xs text-muted-foreground">
          Select {currentOp.needs} set{currentOp.needs > 1 ? 's' : ''}:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {namedSets.map((s) => (
            <button
              key={s.id}
              onClick={() => toggleSelect(s.id)}
              className={`rounded-md border px-2.5 py-1 text-xs font-mono transition-colors ${
                selected.includes(s.id)
                  ? 'border-accent bg-accent/10 text-accent font-semibold'
                  : 'border-border text-muted-foreground hover:border-accent/50'
              }`}
            >
              {s.name}
            </button>
          ))}
          {namedSets.length === 0 && (
            <span className="text-xs text-muted-foreground">Create sets first</span>
          )}
        </div>
      </div>

      <Button
        onClick={() => performOp(op, selected)}
        disabled={!canRun}
        size="sm"
        className="w-full"
      >
        Execute
      </Button>
    </div>
  )
}
