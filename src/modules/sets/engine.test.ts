import { describe, it, expect } from 'vitest'
import { union, intersection, difference, complement, powerSet, cartesianProduct } from './engine'

describe('set operations', () => {
  describe('union', () => {
    it('combines two sets', () => {
      const result = union(['1', '2'], ['2', '3'])
      expect(result.sort()).toEqual(['1', '2', '3'])
    })

    it('deduplicates inputs', () => {
      const result = union(['1', '1', '2'], ['2', '2', '3'])
      expect(result.sort()).toEqual(['1', '2', '3'])
    })

    it('handles empty sets', () => {
      expect(union([], ['1', '2']).sort()).toEqual(['1', '2'])
      expect(union(['1', '2'], []).sort()).toEqual(['1', '2'])
      expect(union([], [])).toEqual([])
    })
  })

  describe('intersection', () => {
    it('returns common elements', () => {
      const result = intersection(['1', '2', '3'], ['2', '3', '4'])
      expect(result.sort()).toEqual(['2', '3'])
    })

    it('returns empty on no overlap', () => {
      expect(intersection(['1', '2'], ['3', '4'])).toEqual([])
    })

    it('handles empty input', () => {
      expect(intersection([], ['1', '2'])).toEqual([])
      expect(intersection(['1', '2'], [])).toEqual([])
    })
  })

  describe('difference', () => {
    it('returns elements in a not in b', () => {
      const result = difference(['1', '2', '3'], ['2', '3', '4'])
      expect(result).toEqual(['1'])
    })

    it('returns empty when all removed', () => {
      expect(difference(['1', '2'], ['1', '2', '3'])).toEqual([])
    })

    it('returns full set when no overlap', () => {
      expect(difference(['1', '2'], ['3', '4']).sort()).toEqual(['1', '2'])
    })
  })

  describe('complement', () => {
    it('returns universal minus set', () => {
      const result = complement(['1', '2'], ['1', '2', '3', '4'])
      expect(result.sort()).toEqual(['3', '4'])
    })

    it('returns empty when set equals universal', () => {
      expect(complement(['1', '2'], ['1', '2'])).toEqual([])
    })

    it('returns universal when set is empty', () => {
      expect(complement([], ['1', '2']).sort()).toEqual(['1', '2'])
    })
  })

  describe('powerSet', () => {
    it('returns 2^n subsets', () => {
      expect(powerSet([])).toHaveLength(1)
      expect(powerSet(['1'])).toHaveLength(2)
      expect(powerSet(['1', '2'])).toHaveLength(4)
      expect(powerSet(['1', '2', '3'])).toHaveLength(8)
    })

    it('contains empty set and full set', () => {
      const ps = powerSet(['1', '2'])
      expect(ps).toContainEqual([])
      expect(ps.map(s => s.sort()).some(s => s.length === 2)).toBe(true)
    })

    it('correct contents for small set', () => {
      const ps = powerSet(['a', 'b'])
      const normalized = ps.map(s => [...s].sort()).sort()
      expect(normalized).toEqual([[], ['a'], ['a', 'b'], ['b']])
    })
  })

  describe('cartesianProduct', () => {
    it('returns all ordered pairs', () => {
      const result = cartesianProduct(['1', '2'], ['a', 'b'])
      expect(result).toEqual([
        ['1', 'a'], ['1', 'b'],
        ['2', 'a'], ['2', 'b'],
      ])
    })

    it('returns empty when either set is empty', () => {
      expect(cartesianProduct([], ['a', 'b'])).toEqual([])
      expect(cartesianProduct(['1', '2'], [])).toEqual([])
    })
  })
})
