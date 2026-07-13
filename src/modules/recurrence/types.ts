export type CharacteristicResult = {
  roots: number[]
  type: string
  formula: string
  latex: string
}

export type HanoiResult = {
  moves: { from: number; to: number; disk: number }[]
  totalMoves: number
}

export type SequenceEntry = {
  step: string
  value: number
}
