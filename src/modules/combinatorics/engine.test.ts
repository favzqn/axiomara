import { describe, it, expect } from 'vitest'
import {
  factorial,
  permutation,
  combination,
  combinationWithRep,
  pascalTriangle,
  binomialCoeff,
} from './engine'

describe('factorial', () => {
  it('factorial(0) = 1', () => { expect(factorial(0)).toBe(1) })
  it('factorial(1) = 1', () => { expect(factorial(1)).toBe(1) })
  it('factorial(5) = 120', () => { expect(factorial(5)).toBe(120) })
  it('factorial(10) = 3628800', () => { expect(factorial(10)).toBe(3628800) })
  it('throws for negative', () => { expect(() => factorial(-1)).toThrow() })
})

describe('permutation', () => {
  it('P(5,3) = 60', () => { expect(permutation(5, 3)).toBe(60) })
  it('P(5,0) = 1', () => { expect(permutation(5, 0)).toBe(1) })
  it('P(5,5) = 120', () => { expect(permutation(5, 5)).toBe(120) })
  it('throws when r > n', () => { expect(() => permutation(3, 5)).toThrow() })
  it('throws for negative', () => { expect(() => permutation(-1, 2)).toThrow() })
})

describe('combination', () => {
  it('C(5,3) = 10', () => { expect(combination(5, 3)).toBe(10) })
  it('C(5,0) = 1', () => { expect(combination(5, 0)).toBe(1) })
  it('C(5,5) = 1', () => { expect(combination(5, 5)).toBe(1) })
  it('C(10,3) = 120', () => { expect(combination(10, 3)).toBe(120) })
  it('throws when r > n', () => { expect(() => combination(3, 5)).toThrow() })
})

describe('combinationWithRep', () => {
  it('C(4+3-1,3) = 20', () => { expect(combinationWithRep(4, 3)).toBe(20) })
  it('C(2+2-1,2) = 3', () => { expect(combinationWithRep(2, 2)).toBe(3) })
  it('throws for n <= 0', () => { expect(() => combinationWithRep(0, 3)).toThrow() })
  it('throws for r < 0', () => { expect(() => combinationWithRep(4, -1)).toThrow() })
})

describe('binomialCoeff', () => {
  it('C(4,2) = 6', () => { expect(binomialCoeff(4, 2)).toBe(6) })
  it('C(n,0) = 1', () => { expect(binomialCoeff(7, 0)).toBe(1) })
  it('C(n,k>n) = 0', () => { expect(binomialCoeff(3, 5)).toBe(0) })
  it('throws for negative', () => { expect(() => binomialCoeff(-1, 2)).toThrow() })
})

describe('pascalTriangle', () => {
  it('row 0 is [1]', () => { expect(pascalTriangle(1)[0]).toEqual([1]) })
  it('row 1 is [1,1]', () => { expect(pascalTriangle(2)[1]).toEqual([1, 1]) })
  it('row 4 is [1,4,6,4,1]', () => { expect(pascalTriangle(5)[4]).toEqual([1, 4, 6, 4, 1]) })
  it('returns correct number of rows', () => { expect(pascalTriangle(5)).toHaveLength(5) })
})
