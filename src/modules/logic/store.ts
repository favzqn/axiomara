import { create } from 'zustand'
import type { ExprNode, LogicalVar, TruthTable } from './types'
import { parseExpression, getVariables } from './parser'
import { generateTruthTable } from './evaluator'

type LogicState = {
  expression: string
  parsedExpr: ExprNode | null
  variables: LogicalVar[]
  truthTable: TruthTable | null
  error: string | null
  setExpression: (expr: string) => void
  parse: () => void
  generateTable: () => void
}

export const useLogicStore = create<LogicState>((set, get) => ({
  expression: '',
  parsedExpr: null,
  variables: [],
  truthTable: null,
  error: null,
  setExpression: (expr) => set({ expression: expr, error: null }),
  parse: () => {
    const { expression } = get()
    if (!expression.trim()) {
      set({ parsedExpr: null, variables: [], truthTable: null, error: null })
      return
    }
    try {
      const expr = parseExpression(expression)
      const vars = getVariables(expr)
      set({ parsedExpr: expr, variables: vars, error: null })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Parse error', parsedExpr: null, variables: [] })
    }
  },
  generateTable: () => {
    const { parsedExpr, variables } = get()
    if (!parsedExpr || variables.length === 0) return
    const table = generateTruthTable(parsedExpr, variables)
    set({ truthTable: table })
  },
}))
