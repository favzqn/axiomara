import SetEditor from '@/modules/sets/components/SetEditor'
import VennDiagram from '@/modules/sets/components/VennDiagram'
import OperationPanel from '@/modules/sets/components/OperationPanel'
import ResultDisplay from '@/modules/sets/components/ResultDisplay'
import PowerSetView from '@/modules/sets/components/PowerSetView'
import TheorySection from '@/modules/shared/TheorySection'
import { setsTheory } from '@/modules/sets/theory'

export default function Sets() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Set Theory</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Create sets, visualize relationships, and perform operations.
        </p>
      </div>

      <div className="mb-6">
        <TheorySection topics={setsTheory} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <SetEditor />
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <OperationPanel />
          </div>
        </div>
        <div className="space-y-4">
          <VennDiagram />
          <ResultDisplay />
          <PowerSetView />
        </div>
      </div>
    </div>
  )
}
