import type { RelationElement, OrderedPair, Relation, RelationProperty, PropertyResult, RelationMatrix } from './types'

export function createRelation(name: string, elements: OrderedPair[], universe: RelationElement[]): Relation {
  const universeSet = new Set(universe.map(String))
  const filtered = elements.filter(([a, b]) => universeSet.has(String(a)) && universeSet.has(String(b)))
  const unique = new Map<string, OrderedPair>()
  for (const pair of filtered) {
    const key = `${pair[0]},${pair[1]}`
    if (!unique.has(key)) unique.set(key, pair)
  }
  return { id: crypto.randomUUID(), name, elements: [...unique.values()] }
}

export function getDomain(relation: Relation): RelationElement[] {
  return [...new Set(relation.elements.map(([a]) => a))]
}

export function getRange(relation: Relation): RelationElement[] {
  return [...new Set(relation.elements.map(([, b]) => b))]
}

export function toMatrix(relation: Relation, universe: RelationElement[]): RelationMatrix {
  const n = universe.length
  const indexMap = new Map(universe.map((el, i) => [String(el), i]))
  const matrix: RelationMatrix = Array.from({ length: n }, () => Array(n).fill(0) as number[])
  for (const [a, b] of relation.elements) {
    const i = indexMap.get(String(a))
    const j = indexMap.get(String(b))
    if (i !== undefined && j !== undefined) {
      matrix[i][j] = 1
    }
  }
  return matrix
}

export function isReflexive(matrix: RelationMatrix): boolean {
  const n = matrix.length
  for (let i = 0; i < n; i++) {
    if (matrix[i][i] !== 1) return false
  }
  return true
}

export function isSymmetric(matrix: RelationMatrix): boolean {
  const n = matrix.length
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (matrix[i][j] !== matrix[j][i]) return false
    }
  }
  return true
}

export function isAntisymmetric(matrix: RelationMatrix): boolean {
  const n = matrix.length
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (matrix[i][j] === 1 && matrix[j][i] === 1) return false
    }
  }
  return true
}

export function isTransitive(matrix: RelationMatrix): boolean {
  const n = matrix.length
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 1) {
        for (let k = 0; k < n; k++) {
          if (matrix[j][k] === 1 && matrix[i][k] !== 1) return false
        }
      }
    }
  }
  return true
}

export function isEquivalence(matrix: RelationMatrix): boolean {
  return isReflexive(matrix) && isSymmetric(matrix) && isTransitive(matrix)
}

export function isPartialOrder(matrix: RelationMatrix): boolean {
  return isReflexive(matrix) && isAntisymmetric(matrix) && isTransitive(matrix)
}

export function checkAllProperties(matrix: RelationMatrix): PropertyResult[] {
  const reflexive = isReflexive(matrix)
  const symmetric = isSymmetric(matrix)
  const antisymmetric = isAntisymmetric(matrix)
  const transitive = isTransitive(matrix)

  return [
    {
      property: 'reflexive' as RelationProperty,
      holds: reflexive,
      explanation: reflexive
        ? 'Every element is related to itself — all diagonal entries are 1.'
        : 'Not all elements are related to themselves — some diagonal entries are 0.',
    },
    {
      property: 'symmetric' as RelationProperty,
      holds: symmetric,
      explanation: symmetric
        ? 'If (a,b) is in R then (b,a) is too — the matrix equals its transpose.'
        : 'There exists (a,b) in R where (b,a) is missing — matrix ≠ transpose.',
    },
    {
      property: 'antisymmetric' as RelationProperty,
      holds: antisymmetric,
      explanation: antisymmetric
        ? 'No pair of distinct elements are mutually related — no symmetric 1s off the diagonal.'
        : 'Some distinct elements are mutually related: (a,b) and (b,a) both exist for a ≠ b.',
    },
    {
      property: 'transitive' as RelationProperty,
      holds: transitive,
      explanation: transitive
        ? 'If (a,b) and (b,c) are in R, then (a,c) is too — boolean matrix multiplication is contained in R.'
        : 'There exist (a,b) and (b,c) in R but (a,c) is missing — transitivity fails.',
    },
    {
      property: 'equivalence' as RelationProperty,
      holds: reflexive && symmetric && transitive,
      explanation: reflexive && symmetric && transitive
        ? 'This is an equivalence relation — it partitions the set into disjoint equivalence classes.'
        : `Not an equivalence relation. Requires reflexive${reflexive ? '✓' : '✗'}, symmetric${symmetric ? '✓' : '✗'}, transitive${transitive ? '✓' : '✗'}.`,
    },
    {
      property: 'partialOrder' as RelationProperty,
      holds: reflexive && antisymmetric && transitive,
      explanation: reflexive && antisymmetric && transitive
        ? 'This is a partial order — it defines a hierarchy with no cycles among distinct elements.'
        : `Not a partial order. Requires reflexive${reflexive ? '✓' : '✗'}, antisymmetric${antisymmetric ? '✓' : '✗'}, transitive${transitive ? '✓' : '✗'}.`,
    },
  ]
}

export function composeRelation(R: Relation, S: Relation, universe: RelationElement[]): Relation {
  const result: OrderedPair[] = []
  for (const [a, b] of R.elements) {
    for (const [c, d] of S.elements) {
      if (String(b) === String(c)) {
        const pair: OrderedPair = [a, d]
        const key = `${a},${d}`
        if (!result.some(([x, y]) => `${x},${y}` === key)) {
          result.push(pair)
        }
      }
    }
  }
  return createRelation(`S ∘ R`, result, universe)
}

export function inverseRelation(R: Relation): Relation {
  return {
    id: crypto.randomUUID(),
    name: `${R.name}⁻¹`,
    elements: R.elements.map(([a, b]): OrderedPair => [b, a]),
  }
}

export function toLatex(relation: Relation): string {
  if (relation.elements.length === 0) return `\\emptyset`
  const pairs = relation.elements.map(([a, b]) => `(${a}, ${b})`).join(', ')
  return `\\{${pairs}\\}`
}

export function matrixToLatex(matrix: RelationMatrix): string {
  const rows = matrix.map((row) => row.join(' & ')).join(' \\\\ ')
  return `\\begin{bmatrix} ${rows} \\end{bmatrix}`
}
