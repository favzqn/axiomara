import { useState, useEffect } from 'react'
import { useLogicStore } from '@/modules/logic/store'
import { getEvaluationSteps } from '@/modules/logic/evaluator'
import { evaluate } from '@/modules/logic/evaluator'
import type { LogicalVar, EvalStep } from '@/modules/logic/types'

export default function EvaluationSteps() {
  const { parsedExpr, variables } = useLogicStore()
  const [assignment, setAssignment] = useState<Record<LogicalVar, boolean>>({
    P: false, Q: false, R: false, S: false,
  })
  const [steps, setSteps] = useState<EvalStep[]>([])
  const [result, setResult] = useState<boolean | null>(null)

  const toggleVar = (v: LogicalVar) => {
    setAssignment((prev) => ({ ...prev, [v]: !prev[v] }))
  }

  useEffect(() => {
    if (!parsedExpr || variables.length === 0) return
    const evalSteps = getEvaluationSteps(parsedExpr, assignment)
    setSteps(evalSteps)
    setResult(evaluate(parsedExpr, assignment))
  }, [parsedExpr, variables, assignment])

  if (!parsedExpr || variables.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">Evaluation Steps</h3>
        <p className="text-sm text-muted-foreground">Parse an expression to evaluate step by step.</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-3 text-sm font-semibold text-foreground uppercase tracking-wide">Evaluation Steps</h3>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {variables.map((v) => (
          <button
            key={v}
            onClick={() => toggleVar(v)}
            className={`rounded-md border px-3 py-1 text-xs font-mono font-semibold transition-colors ${
              assignment[v]
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border text-muted-foreground hover:border-accent/50'
            }`}
          >
            {v} = {assignment[v] ? 'T' : 'F'}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-md border border-border bg-background px-3 py-1.5"
          >
            <span className="text-xs text-muted-foreground w-24 truncate">{step.label}</span>
            <span className="flex-1 font-mono text-xs text-foreground">{step.expression}</span>
            <span className={`font-mono text-xs font-semibold ${step.value ? 'text-accent' : 'text-destructive'}`}>
              {step.value ? 'T' : 'F'}
            </span>
          </div>
        ))}
      </div>

      {result !== null && (
        <div className="mt-3 rounded-md border border-border bg-background px-3 py-2">
          <span className="text-xs text-muted-foreground">Result: </span>
          <span className={`font-mono text-sm font-bold ${result ? 'text-accent' : 'text-destructive'}`}>
            {result ? 'TRUE' : 'FALSE'}
          </span>
        </div>
      )}
    </div>
  )
}
