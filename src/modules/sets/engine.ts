import type { SetElement, NamedSet, SetOperation, OperationResult } from './types'

function toSet(elements: SetElement[]): SetElement[] {
  return [...new Set(elements)]
}

export function union(a: SetElement[], b: SetElement[]): SetElement[] {
  return toSet([...a, ...b])
}

export function intersection(a: SetElement[], b: SetElement[]): SetElement[] {
  const setB = new Set(b)
  return toSet(a.filter((x) => setB.has(x)))
}

export function difference(a: SetElement[], b: SetElement[]): SetElement[] {
  const setB = new Set(b)
  return toSet(a.filter((x) => !setB.has(x)))
}

export function complement(a: SetElement[], universal: SetElement[]): SetElement[] {
  const setA = new Set(a)
  return toSet(universal.filter((x) => !setA.has(x)))
}

export function powerSet(elements: SetElement[]): SetElement[][] {
  const result: SetElement[][] = [[]]
  for (const el of elements) {
    const len = result.length
    for (let i = 0; i < len; i++) {
      result.push([...result[i], el])
    }
  }
  return result
}

export function cartesianProduct(a: SetElement[], b: SetElement[]): [SetElement, SetElement][] {
  const result: [SetElement, SetElement][] = []
  for (const x of a) {
    for (const y of b) {
      result.push([x, y])
    }
  }
  return result
}

export function performOperation(
  op: SetOperation,
  sets: NamedSet[],
  setIds: string[],
  universalSet?: SetElement[]
): OperationResult {
  const operandSets = setIds.map((id) => sets.find((s) => s.id === id)!.elements)
  const operandNames = setIds.map((id) => sets.find((s) => s.id === id)!.name)
  let result: SetElement[] | [SetElement, SetElement][]
  let notation: string

  switch (op) {
    case 'union':
      result = union(operandSets[0], operandSets[1])
      notation = `${operandNames[0]} \\cup ${operandNames[1]} = ${formatRoster(result as SetElement[])}`
      break
    case 'intersection':
      result = intersection(operandSets[0], operandSets[1])
      notation = `${operandNames[0]} \\cap ${operandNames[1]} = ${formatRoster(result as SetElement[])}`
      break
    case 'difference':
      result = difference(operandSets[0], operandSets[1])
      notation = `${operandNames[0]} \\setminus ${operandNames[1]} = ${formatRoster(result as SetElement[])}`
      break
    case 'complement': {
      if (!universalSet) throw new Error('Universal set required for complement')
      result = complement(operandSets[0], universalSet)
      notation = `\\overline{${operandNames[0]}} = ${formatRoster(result as SetElement[])}`
      break
    }
    case 'powerSet': {
      const ps = powerSet(operandSets[0])
      result = ps.map((s) => s.length === 0 ? '\\emptyset' : `{${s.join(', ')}}`).join(', ') as unknown as SetElement[]
      notation = `\\mathcal{P}(${operandNames[0]}) = \\{${result}\\}`
      break
    }
    case 'cartesianProduct':
      result = cartesianProduct(operandSets[0], operandSets[1])
      notation = `${operandNames[0]} \\times ${operandNames[1]} = \\{${(result as [SetElement, SetElement][]).map(([a, b]) => `(${a},${b})`).join(', ')}\\}`
      break
    default:
      throw new Error(`Unknown operation: ${op}`)
  }

  return { id: crypto.randomUUID(), operation: op, operands: setIds, result, notation }
}

function formatRoster(elements: SetElement[]): string {
  return `\\{${elements.join(', ')}\\}`
}
