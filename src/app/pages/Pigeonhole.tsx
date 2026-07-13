import PigeonholeVisualizer from '@/modules/pigeonhole/components/PigeonholeVisualizer'
import ProblemGenerator from '@/modules/pigeonhole/components/ProblemGenerator'
import ExampleProblems from '@/modules/pigeonhole/components/ExampleProblems'
import TheorySection from '@/modules/shared/TheorySection'
import { pigeonholeTheory } from '@/modules/pigeonhole/theory'

export default function PigeonholePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Pigeonhole Principle</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          If there are more pigeons than holes, at least one hole holds multiple pigeons.
        </p>
      </div>
      <div className="mb-6">
        <TheorySection topics={pigeonholeTheory} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <PigeonholeVisualizer />
          <ProblemGenerator />
        </div>
        <div className="space-y-4">
          <ExampleProblems />
        </div>
      </div>
    </div>
  )
}
