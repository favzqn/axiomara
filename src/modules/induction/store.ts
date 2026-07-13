import { create } from 'zustand'
import type { InductionType, InductionProof, SumFormula } from './types'
import { generateProof as generateEngineProof } from './engine'

type InductionState = {
  selectedType: InductionType
  selectedFormula: SumFormula
  currentProof: InductionProof | null
  customFormula: string
  useCustom: boolean
  setSelectedType: (type: InductionType) => void
  setSelectedFormula: (formula: SumFormula) => void
  setCustomFormula: (formula: string) => void
  generateProof: () => void
}

export const useInductionStore = create<InductionState>((set, get) => ({
  selectedType: 'simple',
  selectedFormula: 'oddSum',
  currentProof: null,
  customFormula: '',
  useCustom: false,
  setSelectedType: (type) => set({ selectedType: type }),
  setSelectedFormula: (formula) => set({ selectedFormula: formula, useCustom: false }),
  setCustomFormula: (formula) => set({ customFormula: formula, useCustom: formula.trim().length > 0 }),
  generateProof: () => {
    const { selectedType, selectedFormula, customFormula, useCustom } = get()
    const proof = generateEngineProof(selectedType, selectedFormula)
    if (useCustom && customFormula.trim()) {
      proof.statement = customFormula.trim()
    }
    set({ currentProof: proof })
  },
}))
