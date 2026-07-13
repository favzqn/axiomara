import { create } from 'zustand'
import type { CharacteristicResult, HanoiResult, SequenceEntry } from './types'
import {
  characteristicEquation,
  towerOfHanoi,
  fibonacciSequence,
  solveByIteration,
} from './engine'

type RecurrenceState = {
  a1: number
  a2: number
  charResult: CharacteristicResult | null

  fibN: number
  fibSeq: number[]

  iterRelation: string
  iterInitial: string
  iterN: number
  iterSteps: SequenceEntry[]

  hanoiN: number
  hanoiResult: HanoiResult | null
  hanoiStep: number

  setA1: (v: number) => void
  setA2: (v: number) => void
  calcCharEq: () => void
  setFibN: (v: number) => void
  calcFib: () => void
  setIterRelation: (v: string) => void
  setIterInitial: (v: string) => void
  setIterN: (v: number) => void
  calcIter: () => void
  setHanoiN: (v: number) => void
  calcHanoi: () => void
  setHanoiStep: (v: number) => void
}

export const useRecurrenceStore = create<RecurrenceState>((set, get) => ({
  a1: 1,
  a2: 1,
  charResult: null,

  fibN: 10,
  fibSeq: [],

  iterRelation: 'a(n) = a(n-1) + a(n-2)',
  iterInitial: '0, 1',
  iterN: 15,
  iterSteps: [],

  hanoiN: 3,
  hanoiResult: null,
  hanoiStep: 0,

  setA1: (v) => set({ a1: v }),
  setA2: (v) => set({ a2: v }),
  calcCharEq: () => {
    const { a1, a2 } = get()
    set({ charResult: characteristicEquation(a1, a2) })
  },
  setFibN: (v) => set({ fibN: v }),
  calcFib: () => {
    const { fibN } = get()
    set({ fibSeq: fibonacciSequence(fibN) })
  },
  setIterRelation: (v) => set({ iterRelation: v }),
  setIterInitial: (v) => set({ iterInitial: v }),
  setIterN: (v) => set({ iterN: v }),
  calcIter: () => {
    const { iterInitial, iterN } = get()
    const initial = iterInitial.split(',').map((s) => parseFloat(s.trim())).filter((x) => !isNaN(x))
    set({ iterSteps: solveByIteration('', initial, iterN) })
  },
  setHanoiN: (v) => set({ hanoiN: v, hanoiStep: 0 }),
  calcHanoi: () => {
    const { hanoiN } = get()
    set({ hanoiResult: towerOfHanoi(hanoiN), hanoiStep: 0 })
  },
  setHanoiStep: (v) => set({ hanoiStep: v }),
}))
