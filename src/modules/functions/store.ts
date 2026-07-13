import { create } from 'zustand'
import type { MathFunction, PropertyResult } from './types'
import {
  createFunction,
  checkAllProperties,
  composeFunctions,
  inverseFunction,
} from './engine'

type FunctionsState = {
  domain: string
  codomain: string
  mappingPairs: string
  currentFunction: MathFunction | null
  properties: PropertyResult[]
  secondFunctionPairs: string
  composedFunction: MathFunction | null
  inverseResult: MathFunction | null
  setDomain: (d: string) => void
  setCodomain: (c: string) => void
  setMappingPairs: (p: string) => void
  setSecondFunctionPairs: (p: string) => void
  buildFunction: () => void
  checkProperties: () => void
  compose: () => void
  invert: () => void
}

function parseElements(raw: string) {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function parsePairs(raw: string): [string, string][] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((pair) => {
      const [from, to] = pair.split('->').map((p) => p.trim())
      return [from, to] as [string, string]
    })
    .filter(([f, t]) => f && t)
}

export const useFunctionsStore = create<FunctionsState>((set, get) => ({
  domain: '',
  codomain: '',
  mappingPairs: '',
  currentFunction: null,
  properties: [],
  secondFunctionPairs: '',
  composedFunction: null,
  inverseResult: null,

  setDomain: (d) => set({ domain: d }),
  setCodomain: (c) => set({ codomain: c }),
  setMappingPairs: (p) => set({ mappingPairs: p }),
  setSecondFunctionPairs: (p) => set({ secondFunctionPairs: p }),

  buildFunction: () => {
    const { domain, codomain, mappingPairs } = get()
    if (!domain.trim() || !codomain.trim() || !mappingPairs.trim()) return
    const domainEls = parseElements(domain)
    const codomainEls = parseElements(codomain)
    const pairs = parsePairs(mappingPairs)
    const fn = createFunction('f', domainEls, codomainEls, pairs)
    set({ currentFunction: fn, properties: [], composedFunction: null, inverseResult: null })
  },

  checkProperties: () => {
    const { currentFunction } = get()
    if (!currentFunction) return
    set({ properties: checkAllProperties(currentFunction) })
  },

  compose: () => {
    const { currentFunction, secondFunctionPairs } = get()
    if (!currentFunction || !secondFunctionPairs.trim()) return

    const pairs = parsePairs(secondFunctionPairs)
    const codomainEls = [...new Set(pairs.map(([, t]) => t))]
    const range = [...new Set(currentFunction.mappings.map((m) => m.to))]
    const g = createFunction('g', range, codomainEls, pairs)

    const composed = composeFunctions(currentFunction, g)
    set({ composedFunction: composed })
  },

  invert: () => {
    const { currentFunction } = get()
    if (!currentFunction) return
    const inv = inverseFunction(currentFunction)
    set({ inverseResult: inv })
  },
}))
