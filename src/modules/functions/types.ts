export type FunctionElement = string | number
export type FunctionMapping = { from: FunctionElement; to: FunctionElement }
export type MathFunction = {
  id: string
  name: string
  domain: FunctionElement[]
  codomain: FunctionElement[]
  mappings: FunctionMapping[]
}
export type FunctionProperty = 'injective' | 'surjective' | 'bijective'
export type PropertyResult = {
  property: FunctionProperty
  holds: boolean
  explanation: string
}
