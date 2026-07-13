export type RelationElement = string | number
export type OrderedPair = [RelationElement, RelationElement]
export type Relation = {
  id: string
  name: string
  elements: OrderedPair[]
}
export type RelationProperty = 'reflexive' | 'symmetric' | 'antisymmetric' | 'transitive' | 'equivalence' | 'partialOrder'
export type PropertyResult = {
  property: RelationProperty
  holds: boolean
  explanation: string
}
export type RelationMatrix = number[][]
