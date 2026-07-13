import { describe, it, expect } from 'vitest'
import {
  createFunction,
  isInjective,
  isSurjective,
  isBijective,
  composeFunctions,
  inverseFunction,
  getRange,
} from './engine'

describe('isInjective', () => {
  it('true when no collisions', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5, 6], [[1, 4], [2, 5], [3, 6]])
    expect(isInjective(f)).toBe(true)
  })

  it('false when collisions exist', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5], [[1, 4], [2, 4], [3, 5]])
    expect(isInjective(f)).toBe(false)
  })
})

describe('isSurjective', () => {
  it('true when range equals codomain', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5, 6], [[1, 4], [2, 5], [3, 6]])
    expect(isSurjective(f)).toBe(true)
  })

  it('false when codomain has uncovered elements', () => {
    const f = createFunction('f', [1, 2], [4, 5, 6], [[1, 4], [2, 5]])
    expect(isSurjective(f)).toBe(false)
  })
})

describe('isBijective', () => {
  it('true when injective and surjective', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5, 6], [[1, 4], [2, 5], [3, 6]])
    expect(isBijective(f)).toBe(true)
  })

  it('false when not injective', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5], [[1, 4], [2, 4], [3, 5]])
    expect(isBijective(f)).toBe(false)
  })
})

describe('composeFunctions', () => {
  it('composes g ∘ f', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5, 6], [[1, 4], [2, 5], [3, 6]])
    const g = createFunction('g', [4, 5, 6], [7, 8, 9], [[4, 7], [5, 8], [6, 9]])
    const h = composeFunctions(f, g)
    expect(h).not.toBeNull()
    expect(h!.mappings).toHaveLength(3)
    const map = new Map(h!.mappings.map(m => [String(m.from), m.to]))
    expect(map.get('1')).toBe(7)
    expect(map.get('2')).toBe(8)
    expect(map.get('3')).toBe(9)
  })

  it('handles partial overlap', () => {
    const f = createFunction('f', [1, 2], [3, 4], [[1, 3], [2, 4]])
    const g = createFunction('g', [3], [5], [[3, 5]])
    const h = composeFunctions(f, g)
    expect(h!.mappings).toHaveLength(1)
    expect(h!.mappings[0].from).toBe(1)
    expect(h!.mappings[0].to).toBe(5)
  })
})

describe('inverseFunction', () => {
  it('returns null for non-bijective', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5], [[1, 4], [2, 4], [3, 5]])
    expect(inverseFunction(f)).toBeNull()
  })

  it('returns correct inverse for bijective', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5, 6], [[1, 4], [2, 5], [3, 6]])
    const inv = inverseFunction(f)
    expect(inv).not.toBeNull()
    const map = new Map(inv!.mappings.map(m => [String(m.from), m.to]))
    expect(map.get('4')).toBe(1)
    expect(map.get('5')).toBe(2)
    expect(map.get('6')).toBe(3)
  })
})

describe('getRange', () => {
  it('returns unique mapped values', () => {
    const f = createFunction('f', [1, 2, 3], [4, 5], [[1, 4], [2, 4], [3, 5]])
    expect(getRange(f).sort()).toEqual([4, 5])
  })
})
