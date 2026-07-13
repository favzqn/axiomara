import { describe, it, expect } from 'vitest'
import {
  createRelation,
  isReflexive,
  isSymmetric,
  isAntisymmetric,
  isTransitive,
  isEquivalence,
  isPartialOrder,
  composeRelation,
  inverseRelation,
  toMatrix,
} from './engine'
import type { OrderedPair, RelationElement } from './types'

const U = [1, 2, 3] as RelationElement[]

describe('createRelation', () => {
  it('deduplicates pairs', () => {
    const rel = createRelation('R', [[1, 2], [1, 2], [2, 3]] as OrderedPair[], U)
    expect(rel.elements).toHaveLength(2)
  })

  it('filters pairs outside universe', () => {
    const rel = createRelation('R', [[1, 2], [1, 4]] as OrderedPair[], U)
    expect(rel.elements).toHaveLength(1)
    expect(rel.elements[0]).toEqual([1, 2])
  })
})

describe('toMatrix', () => {
  it('produces correct matrix', () => {
    const rel = createRelation('R', [[1, 1], [1, 2], [2, 3]] as OrderedPair[], U)
    const m = toMatrix(rel, U)
    expect(m).toEqual([
      [1, 1, 0],
      [0, 0, 1],
      [0, 0, 0],
    ])
  })
})

describe('isReflexive', () => {
  it('true when all diagonal 1', () => {
    const rel = createRelation('R', [[1, 1], [2, 2], [3, 3], [1, 2]] as OrderedPair[], U)
    expect(isReflexive(toMatrix(rel, U))).toBe(true)
  })

  it('false when diagonal missing', () => {
    const rel = createRelation('R', [[1, 1], [2, 2]] as OrderedPair[], U)
    expect(isReflexive(toMatrix(rel, U))).toBe(false)
  })
})

describe('isSymmetric', () => {
  it('true for symmetric relation', () => {
    const rel = createRelation('R', [[1, 2], [2, 1], [2, 3], [3, 2]] as OrderedPair[], U)
    expect(isSymmetric(toMatrix(rel, U))).toBe(true)
  })

  it('false when asymmetric pair exists', () => {
    const rel = createRelation('R', [[1, 2]] as OrderedPair[], U)
    expect(isSymmetric(toMatrix(rel, U))).toBe(false)
  })
})

describe('isAntisymmetric', () => {
  it('true for antisymmetric (no mutual off-diag)', () => {
    const rel = createRelation('R', [[1, 1], [1, 2], [2, 3]] as OrderedPair[], U)
    expect(isAntisymmetric(toMatrix(rel, U))).toBe(true)
  })

  it('false when mutual pair exists', () => {
    const rel = createRelation('R', [[1, 2], [2, 1]] as OrderedPair[], U)
    expect(isAntisymmetric(toMatrix(rel, U))).toBe(false)
  })
})

describe('isTransitive', () => {
  it('true for transitive relation', () => {
    const rel = createRelation('R', [[1, 2], [2, 3], [1, 3]] as OrderedPair[], U)
    expect(isTransitive(toMatrix(rel, U))).toBe(true)
  })

  it('false when transitivity fails', () => {
    const rel = createRelation('R', [[1, 2], [2, 3]] as OrderedPair[], U)
    expect(isTransitive(toMatrix(rel, U))).toBe(false)
  })
})

describe('isEquivalence', () => {
  it('true for identity relation', () => {
    const rel = createRelation('R', [[1, 1], [2, 2], [3, 3]] as OrderedPair[], U)
    expect(isEquivalence(toMatrix(rel, U))).toBe(true)
  })

  it('false for non-reflexive', () => {
    const rel = createRelation('R', [[1, 2], [2, 1]] as OrderedPair[], U)
    expect(isEquivalence(toMatrix(rel, U))).toBe(false)
  })
})

describe('isPartialOrder', () => {
  it('true for ≤ on {1,2,3}', () => {
    const pairs: OrderedPair[] = [
      [1, 1], [2, 2], [3, 3],
      [1, 2], [1, 3], [2, 3],
    ]
    const rel = createRelation('R', pairs, U)
    expect(isPartialOrder(toMatrix(rel, U))).toBe(true)
  })

  it('false when not antisymmetric', () => {
    const rel = createRelation('R', [[1, 1], [2, 2], [3, 3], [1, 2], [2, 1]] as OrderedPair[], U)
    expect(isPartialOrder(toMatrix(rel, U))).toBe(false)
  })
})

describe('composeRelation', () => {
  it('composes R and S', () => {
    const R = createRelation('R', [[1, 2], [2, 3]] as OrderedPair[], U)
    const S = createRelation('S', [[2, 3], [3, 1]] as OrderedPair[], U)
    const comp = composeRelation(R, S, U)
    const pairs = comp.elements.map(([a, b]) => `${a},${b}`).sort()
    expect(pairs).toEqual(['1,3', '2,1'])
  })
})

describe('inverseRelation', () => {
  it('swaps pairs', () => {
    const R = createRelation('R', [[1, 2], [2, 3]] as OrderedPair[], U)
    const inv = inverseRelation(R)
    const pairs = inv.elements.map(([a, b]) => `${a},${b}`).sort()
    expect(pairs).toEqual(['2,1', '3,2'])
  })
})
