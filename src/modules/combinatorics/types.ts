export type OperationType =
  | 'permutation'
  | 'combination'
  | 'multiset'
  | 'combinationRep'
  | 'factorial'
  | 'binomialCoeff'

export type CalculationResult = {
  operation: OperationType
  formula: string
  result: number
  steps: string[]
  latex: string
}
