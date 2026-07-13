import { create } from 'zustand'
import type { NamedSet, SetElement, SetOperation, OperationResult } from './types'
import { performOperation } from './engine'

type SetsState = {
  namedSets: NamedSet[]
  universalSet: SetElement[]
  results: OperationResult[]
  addSet: (name: string, elements: SetElement[]) => void
  removeSet: (id: string) => void
  updateSet: (id: string, name: string, elements: SetElement[]) => void
  setUniversal: (elements: SetElement[]) => void
  performOp: (op: SetOperation, setIds: string[]) => void
  clearResults: () => void
}

export const useSetsStore = create<SetsState>((set, get) => ({
  namedSets: [],
  universalSet: [],
  results: [],
  addSet: (name, elements) =>
    set((s) => ({
      namedSets: [...s.namedSets, { id: crypto.randomUUID(), name, elements: [...new Set(elements)] }],
    })),
  removeSet: (id) =>
    set((s) => ({ namedSets: s.namedSets.filter((ns) => ns.id !== id) })),
  updateSet: (id, name, elements) =>
    set((s) => ({
      namedSets: s.namedSets.map((ns) =>
        ns.id === id ? { ...ns, name, elements: [...new Set(elements)] } : ns
      ),
    })),
  setUniversal: (elements) => set({ universalSet: [...new Set(elements)] }),
  performOp: (op, setIds) => {
    const { namedSets, universalSet } = get()
    try {
      const result = performOperation(op, namedSets, setIds, universalSet.length > 0 ? universalSet : undefined)
      set((s) => ({ results: [...s.results, result] }))
    } catch (e) {
      console.error(e)
    }
  },
  clearResults: () => set({ results: [] }),
}))
