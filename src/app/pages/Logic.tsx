import ExpressionBuilder from '@/modules/logic/components/ExpressionBuilder'
import TruthTable from '@/modules/logic/components/TruthTable'
import ExpressionTree from '@/modules/logic/components/ExpressionTree'
import EvaluationSteps from '@/modules/logic/components/EvaluationSteps'
import TheorySection from '@/modules/shared/TheorySection'
import { logicTheory } from '@/modules/logic/theory'

export default function Logic() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Logic</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Build logical expressions, generate truth tables, and visualize expression trees.
        </p>
      </div>

      <div className="mb-6">
        <TheorySection topics={logicTheory} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <ExpressionBuilder />
          </div>
          <ExpressionTree />
        </div>
        <div className="space-y-4">
          <TruthTable />
          <EvaluationSteps />
        </div>
      </div>
    </div>
  )
}
