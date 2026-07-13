import { useBoolStore } from '@/modules/boolean/store'
import BoolExprEditor from '@/modules/boolean/components/BoolExprEditor'
import SimplificationView from '@/modules/boolean/components/SimplificationView'
import KarnaughMap from '@/modules/boolean/components/KarnaughMap'
import LogicCircuit from '@/modules/boolean/components/LogicCircuit'
import TheorySection from '@/modules/shared/TheorySection'
import { booleanTheory } from '@/modules/boolean/theory'

export default function BooleanPage() {
  const { numVars, setNumVars } = useBoolStore()

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Boolean Algebra</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Simplify Boolean expressions, explore Karnaugh maps, and visualize logic circuits.
        </p>
      </div>

      <div className="mb-6">
        <TheorySection topics={booleanTheory} />
      </div>

      <div className="mb-4 flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Variables:</span>
        {([2, 3, 4] as const).map((n) => (
          <button
            key={n}
            onClick={() => setNumVars(n)}
            className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
              numVars === n
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border text-muted-foreground hover:border-accent/50'
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <BoolExprEditor />
          </div>
          <SimplificationView />
        </div>
        <div className="space-y-4">
          <KarnaughMap />
          <LogicCircuit />
        </div>
      </div>
    </div>
  )
}
