export type InductionType = 'simple' | 'strong' | 'extended'

export type InductionStep = {
  label: string
  description: string
  formula?: string
  explanation: string
}

export type InductionProof = {
  type: InductionType
  statement: string
  baseCase: InductionStep
  inductiveHypothesis: InductionStep
  inductiveStep: InductionStep
  conclusion: InductionStep
}

export type SumFormula = 'oddSum' | 'geometricSum' | 'factorialSum' | 'divisibility'
