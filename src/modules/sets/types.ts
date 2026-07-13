export type SetElement = string
export type NamedSet = { id: string; name: string; elements: SetElement[] }
export type SetOperation =
  | 'union'
  | 'intersection'
  | 'difference'
  | 'complement'
  | 'powerSet'
  | 'cartesianProduct'
export type OperationResult = {
  id: string
  operation: SetOperation
  operands: string[]
  result: SetElement[] | [SetElement, SetElement][]
  notation: string
}
