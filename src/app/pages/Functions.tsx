import FunctionBuilder from '@/modules/functions/components/FunctionBuilder'
import MappingDiagram from '@/modules/functions/components/MappingDiagram'
import PropertyChecker from '@/modules/functions/components/PropertyChecker'
import TheorySection from '@/modules/shared/TheorySection'
import { functionsTheory } from '@/modules/functions/theory'

export default function FunctionsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Functions</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Domain, codomain, injective, surjective, bijective, and composition.
        </p>
      </div>
      <div className="mb-6">
        <TheorySection topics={functionsTheory} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <FunctionBuilder />
          </div>
          <PropertyChecker />
        </div>
        <div className="space-y-4">
          <MappingDiagram />
        </div>
      </div>
    </div>
  )
}
