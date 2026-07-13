import ProofViewer from '@/modules/induction/components/ProofViewer'
import FormulaSelector from '@/modules/induction/components/FormulaSelector'
import InductionVisualizer from '@/modules/induction/components/InductionVisualizer'
import TheorySection from '@/modules/shared/TheorySection'
import { inductionTheory } from '@/modules/induction/theory'
import { useInductionStore } from '@/modules/induction/store'

export default function InductionPage() {
  const { currentProof } = useInductionStore()
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Mathematical Induction</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Prove statements for all natural numbers through base case, hypothesis, and inductive step.
        </p>
      </div>
      <div className="mb-6">
        <TheorySection topics={inductionTheory} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <FormulaSelector />
          </div>
          {currentProof && <ProofViewer proof={currentProof} />}
        </div>
        <div className="space-y-4">
          <InductionVisualizer />
        </div>
      </div>
    </div>
  )
}
