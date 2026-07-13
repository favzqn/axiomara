import Calculator from '@/modules/inclusion-exclusion/components/Calculator'
import SetVisualizer from '@/modules/inclusion-exclusion/components/SetVisualizer'
import DivisibleCounter from '@/modules/inclusion-exclusion/components/DivisibleCounter'
import DerangementView from '@/modules/inclusion-exclusion/components/DerangementView'
import TheorySection from '@/modules/shared/TheorySection'
import { inclusionExclusionTheory } from '@/modules/inclusion-exclusion/theory'

export default function InclusionExclusionPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Inclusion-Exclusion</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Count accurately by correcting for overlaps: add singles, subtract pairs, add triples, and so on.
        </p>
      </div>
      <div className="mb-6">
        <TheorySection topics={inclusionExclusionTheory} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <Calculator />
          <SetVisualizer />
        </div>
        <div className="space-y-4">
          <DivisibleCounter />
          <DerangementView />
        </div>
      </div>
    </div>
  )
}
