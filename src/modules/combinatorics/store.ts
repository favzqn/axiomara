import { create } from 'zustand'
import type { OperationType, CalculationResult } from './types'
import {
  calcPermutation,
  calcCombination,
  calcMultiset,
  calcCombinationRep,
  calcBinomialCoeff,
  factorial,
} from './engine'

type CombinatoricsState = {
  n: number
  r: number
  selectedOp: OperationType
  result: CalculationResult | null
  nValues: number[]
  multisetCounts: string
  error: string | null
  setN: (n: number) => void
  setR: (r: number) => void
  setSelectedOp: (op: OperationType) => void
  setMultisetCounts: (counts: string) => void
  calculate: () => void
}

export const useCombinatoricsStore = create<CombinatoricsState>((set, get) => ({
  n: 5,
  r: 3,
  selectedOp: 'permutation',
  result: null,
  nValues: [],
  multisetCounts: '4,4,2',
  error: null,
  setN: (n) => set({ n }),
  setR: (r) => set({ r }),
  setSelectedOp: (op) => set({ selectedOp: op, result: null, error: null }),
  setMultisetCounts: (counts) => set({ multisetCounts: counts }),
  calculate: () => {
    const { n, r, selectedOp, multisetCounts } = get()
    set({ error: null })
    try {
      let result: CalculationResult
      switch (selectedOp) {
        case 'factorial':
          result = {
            operation: 'factorial',
            formula: 'n!',
            result: factorial(n),
            steps: [`${n}! = ${factorial(n).toLocaleString('en-US')}`],
            latex: `${n}! = ${factorial(n).toLocaleString('en-US')}`,
          }
          break
        case 'permutation':
          result = calcPermutation(n, r)
          break
        case 'combination':
          result = calcCombination(n, r)
          break
        case 'multiset': {
          const counts = multisetCounts
            .split(',')
            .map((s) => parseInt(s.trim(), 10))
            .filter((x) => !isNaN(x))
          if (counts.length === 0) {
            set({ error: 'Enter comma-separated counts for multiset' })
            return
          }
          const total = counts.reduce((a, b) => a + b, 0)
          result = calcMultiset(total, counts)
          break
        }
        case 'combinationRep':
          result = calcCombinationRep(n, r)
          break
        case 'binomialCoeff':
          result = calcBinomialCoeff(n, r)
          break
        default:
          set({ error: 'Unknown operation' })
          return
      }
      set({ result })
    } catch (e) {
      set({ error: (e as Error).message })
    }
  },
}))
