import { create } from 'zustand'
import type { PigeonholeResult, ExampleProblem } from './types'
import { checkPigeonhole, findMinPigeons, generalizedPigeonhole, generateExamples } from './engine'

type PigeonholeState = {
  items: number
  containers: number
  r: number
  result: PigeonholeResult | null
  minPigeons: number | null
  generalizedResult: boolean | null
  examples: ExampleProblem[]
  setItems: (n: number) => void
  setContainers: (k: number) => void
  setR: (r: number) => void
  check: () => void
  findMin: () => void
  checkGeneralized: () => void
  loadExamples: () => void
}

export const usePigeonholeStore = create<PigeonholeState>((set, get) => ({
  items: 10,
  containers: 3,
  r: 4,
  result: null,
  minPigeons: null,
  generalizedResult: null,
  examples: [],
  setItems: (n) => set({ items: n }),
  setContainers: (k) => set({ containers: k }),
  setR: (r) => set({ r }),
  check: () => {
    const { items, containers } = get()
    set({ result: checkPigeonhole(items, containers) })
  },
  findMin: () => {
    const { items, containers } = get()
    set({ minPigeons: findMinPigeons(items, containers) })
  },
  checkGeneralized: () => {
    const { items, containers, r } = get()
    set({ generalizedResult: generalizedPigeonhole(items, containers, r) })
  },
  loadExamples: () => {
    set({ examples: generateExamples() })
  },
}))
