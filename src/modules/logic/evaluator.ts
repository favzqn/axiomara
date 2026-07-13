import type { ExprNode, LogicalVar, TruthRow, TruthTable, EvalStep } from './types'

export function evaluate(expr: ExprNode, assignment: Record<LogicalVar, boolean>): boolean {
  switch (expr.type) {
    case 'var':
      return assignment[expr.name]
    case 'neg':
      return !evaluate(expr.child, assignment)
    case 'op': {
      const l = evaluate(expr.left, assignment)
      const r = evaluate(expr.right, assignment)
      switch (expr.op) {
        case 'AND': return l && r
        case 'OR': return l || r
        case 'XOR': return l !== r
        case 'IMPLIES': return !l || r
        case 'BICONDITIONAL': return l === r
        case 'NOT': return !l
      }
    }
  }
}

export function generateTruthTable(expr: ExprNode, vars: LogicalVar[]): TruthTable {
  const n = vars.length
  const rows: TruthRow[] = []
  const total = Math.pow(2, n)

  for (let i = 0; i < total; i++) {
    const assignment = {} as Record<LogicalVar, boolean>
    for (let j = 0; j < n; j++) {
      assignment[vars[j]] = Boolean((i >> (n - 1 - j)) & 1)
    }
    const row = { ...assignment, result: evaluate(expr, assignment) } as TruthRow
    rows.push(row)
  }

  return { vars, rows }
}

export function getEvaluationSteps(expr: ExprNode, assignment: Record<LogicalVar, boolean>): EvalStep[] {
  const steps: EvalStep[] = []

  const walk = (node: ExprNode): boolean => {
    switch (node.type) {
      case 'var': {
        const val = assignment[node.name]
        steps.push({ label: node.name, expression: node.name, value: val })
        return val
      }
      case 'neg': {
        const childVal = walk(node.child)
        const val = !childVal
        steps.push({ label: 'NOT', expression: `¬${childVal}`, value: val })
        return val
      }
      case 'op': {
        const leftVal = walk(node.left)
        const rightVal = walk(node.right)
        let val: boolean
        switch (node.op) {
          case 'AND': val = leftVal && rightVal; break
          case 'OR': val = leftVal || rightVal; break
          case 'XOR': val = leftVal !== rightVal; break
          case 'IMPLIES': val = !leftVal || rightVal; break
          case 'BICONDITIONAL': val = leftVal === rightVal; break
          default: val = false
        }
        const opSymbol = { AND: '∧', OR: '∨', XOR: '⊕', IMPLIES: '→', BICONDITIONAL: '↔', NOT: '¬' }[node.op]
        steps.push({
          label: node.op,
          expression: `${leftVal} ${opSymbol} ${rightVal}`,
          value: val,
        })
        return val
      }
    }
  }

  walk(expr)
  return steps
}
