export type LogicalVar = 'P' | 'Q' | 'R' | 'S'
export type LogicOp = 'AND' | 'OR' | 'NOT' | 'XOR' | 'IMPLIES' | 'BICONDITIONAL'

export type ExprNode =
  | { type: 'var'; name: LogicalVar }
  | { type: 'op'; op: LogicOp; left: ExprNode; right: ExprNode }
  | { type: 'neg'; child: ExprNode }

export type TruthRow = Record<LogicalVar, boolean> & { result: boolean }
export type TruthTable = { vars: LogicalVar[]; rows: TruthRow[] }

export type EvalStep = {
  label: string
  expression: string
  value: boolean
}
