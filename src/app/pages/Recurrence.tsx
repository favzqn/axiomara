import FibonacciVisualizer from '@/modules/recurrence/components/FibonacciVisualizer'
import RecurrenceSolver from '@/modules/recurrence/components/RecurrenceSolver'
import TowerOfHanoi from '@/modules/recurrence/components/TowerOfHanoi'
import SequenceDisplay from '@/modules/recurrence/components/SequenceDisplay'
import TheorySection from '@/modules/shared/TheorySection'
import { recurrenceTheory } from '@/modules/recurrence/theory'

export default function RecurrencePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Recurrence Relations</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Solve recurrences, compute sequences, and analyze recursive algorithms.
        </p>
      </div>
      <div className="mb-6">
        <TheorySection topics={recurrenceTheory} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <RecurrenceSolver />
          <FibonacciVisualizer />
        </div>
        <div className="space-y-4">
          <TowerOfHanoi />
          <SequenceDisplay />
        </div>
      </div>
    </div>
  )
}
