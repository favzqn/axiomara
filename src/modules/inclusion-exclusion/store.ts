import { create } from 'zustand'
import type { DivisibleResult, DerangementStep } from './types'
import {
  inclusionExclusion2,
  inclusionExclusion3,
  countDivisible,
  derangementsSteps,
} from './engine'

type InclusionExclusionState = {
  setA: number
  setB: number
  setC: number
  intersectionAB: number
  intersectionAC: number
  intersectionBC: number
  intersectionABC: number
  twoSetResult: number | null
  threeSetResult: number | null

  divN: number
  divisors: string
  divisibleResult: DivisibleResult | null

  derN: number
  derSteps: DerangementStep[]

  setSetA: (v: number) => void
  setSetB: (v: number) => void
  setSetC: (v: number) => void
  setIntersectionAB: (v: number) => void
  setIntersectionAC: (v: number) => void
  setIntersectionBC: (v: number) => void
  setIntersectionABC: (v: number) => void
  calcTwoSet: () => void
  calcThreeSet: () => void
  setDivN: (v: number) => void
  setDivisors: (v: string) => void
  calcDivisible: () => void
  setDerN: (v: number) => void
  calcDerangements: () => void
}

export const useInclusionExclusionStore = create<InclusionExclusionState>((set, get) => ({
  setA: 20,
  setB: 15,
  setC: 10,
  intersectionAB: 5,
  intersectionAC: 3,
  intersectionBC: 4,
  intersectionABC: 1,
  twoSetResult: null,
  threeSetResult: null,

  divN: 100,
  divisors: '3, 5',
  divisibleResult: null,

  derN: 6,
  derSteps: [],

  setSetA: (v) => set({ setA: v }),
  setSetB: (v) => set({ setB: v }),
  setSetC: (v) => set({ setC: v }),
  setIntersectionAB: (v) => set({ intersectionAB: v }),
  setIntersectionAC: (v) => set({ intersectionAC: v }),
  setIntersectionBC: (v) => set({ intersectionBC: v }),
  setIntersectionABC: (v) => set({ intersectionABC: v }),

  calcTwoSet: () => {
    const { setA, setB, intersectionAB } = get()
    set({ twoSetResult: inclusionExclusion2(setA, setB, intersectionAB) })
  },
  calcThreeSet: () => {
    const { setA, setB, setC, intersectionAB, intersectionAC, intersectionBC, intersectionABC } = get()
    set({ threeSetResult: inclusionExclusion3(setA, setB, setC, intersectionAB, intersectionAC, intersectionBC, intersectionABC) })
  },

  setDivN: (v) => set({ divN: v }),
  setDivisors: (v) => set({ divisors: v }),
  calcDivisible: () => {
    const { divN, divisors } = get()
    const nums = divisors.split(',').map((s) => parseInt(s.trim(), 10)).filter((x) => !isNaN(x) && x > 0)
    set({ divisibleResult: countDivisible(divN, nums) })
  },

  setDerN: (v) => set({ derN: v }),
  calcDerangements: () => {
    const { derN } = get()
    set({ derSteps: derangementsSteps(derN) })
  },
}))
