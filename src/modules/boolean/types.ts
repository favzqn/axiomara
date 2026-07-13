export type BoolVar = 'A' | 'B' | 'C' | 'D'

export type BoolExpr =
  | { type: 'var'; name: BoolVar; complement: boolean }
  | { type: 'and'; left: BoolExpr; right: BoolExpr }
  | { type: 'or'; left: BoolExpr; right: BoolExpr }

export type SimplificationStep = {
  from: string
  to: string
  law: string
}

export type KMapCell = {
  row: number
  col: number
  value: 0 | 1
  minterm: number
  grouped: boolean
  groupColor: string
}

export type KMap = {
  vars: BoolVar[]
  cells: KMapCell[][]
  groups: KMapGroup[]
  simplified: string
}

export type KMapGroup = {
  cells: { row: number; col: number }[]
  color: string
}
