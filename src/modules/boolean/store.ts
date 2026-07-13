import { create } from 'zustand'
import type { BoolVar, KMap, SimplificationStep } from './types'
import { parseBoolExpr, simplify } from './simplifier'
import { buildKMap } from './kmap'

type BoolState = {
  expression: string
  numVars: 2 | 3 | 4
  minterms: number[]
  simplification: SimplificationStep[]
  kmap: KMap | null
  error: string | null
  setExpression: (expr: string) => void
  setNumVars: (n: 2 | 3 | 4) => void
  setMinterms: (minterms: number[]) => void
  toggleMinterm: (m: number) => void
  parseAndSimplify: () => void
  generateKMap: () => void
}

export const useBoolStore = create<BoolState>((set, get) => ({
  expression: '',
  numVars: 3,
  minterms: [],
  simplification: [],
  kmap: null,
  error: null,
  setExpression: (expr) => set({ expression: expr, error: null }),
  setNumVars: (n) => {
    const maxMinterm = Math.pow(2, n) - 1
    set({
      numVars: n,
      minterms: get().minterms.filter((m) => m <= maxMinterm),
      kmap: null,
    })
  },
  setMinterms: (minterms) => set({ minterms }),
  toggleMinterm: (m) =>
    set((s) => ({
      minterms: s.minterms.includes(m)
        ? s.minterms.filter((x) => x !== m)
        : [...s.minterms, m].sort((a, b) => a - b),
    })),
  parseAndSimplify: () => {
    const { expression } = get()
    try {
      const expr = parseBoolExpr(expression)
      const steps = simplify(expr)
      set({ simplification: steps, error: null })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Parse error' })
    }
  },
  generateKMap: () => {
    const { numVars, minterms } = get()
    const varNames: BoolVar[] = ['A', 'B', 'C', 'D'].slice(0, numVars) as BoolVar[]
    try {
      const kmap = buildKMap(varNames, minterms)
      set({ kmap, error: null })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'K-Map error' })
    }
  },
}))
