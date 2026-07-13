import { describe, it, expect } from 'vitest'
import { generateProof, verifyBaseCase } from './engine'

describe('generateProof', () => {
  describe('simple induction', () => {
    it('oddSum has correct statement', () => {
      const proof = generateProof('simple', 'oddSum')
      expect(proof.type).toBe('simple')
      expect(proof.statement).toContain('n^2')
      expect(proof.baseCase).toBeDefined()
      expect(proof.inductiveHypothesis).toBeDefined()
      expect(proof.inductiveStep).toBeDefined()
      expect(proof.conclusion).toBeDefined()
    })

    it('divisibility has correct statement', () => {
      const proof = generateProof('simple', 'divisibility')
      expect(proof.statement).toContain('6')
    })

    it('geometricSum has correct statement', () => {
      const proof = generateProof('simple', 'geometricSum')
      expect(proof.statement).toContain('2')
    })

    it('factorialSum has correct statement', () => {
      const proof = generateProof('simple', 'factorialSum')
      expect(proof.statement).toContain('!')
    })
  })

  describe('strong induction', () => {
    it('oddSum uses strong induction wording', () => {
      const proof = generateProof('strong', 'oddSum')
      expect(proof.type).toBe('strong')
      expect(proof.inductiveHypothesis.label).toContain('Strong')
      expect(proof.inductiveStep.label).toContain('Strong')
    })

    it('divisibility uses strong induction wording', () => {
      const proof = generateProof('strong', 'divisibility')
      expect(proof.type).toBe('strong')
      expect(proof.inductiveHypothesis.label).toContain('Strong')
    })
  })

  describe('extended induction', () => {
    it('geometricSum references n₀', () => {
      const proof = generateProof('extended', 'geometricSum')
      expect(proof.type).toBe('extended')
      expect(proof.baseCase.label).toContain('n₀')
    })

    it('oddSum references n₀', () => {
      const proof = generateProof('extended', 'oddSum')
      expect(proof.type).toBe('extended')
      expect(proof.baseCase.label).toContain('n₀')
    })
  })
})

describe('verifyBaseCase', () => {
  it('oddSum at n=1', () => {
    const result = verifyBaseCase('oddSum', 1)
    expect(result.holds).toBe(true)
  })

  it('oddSum at n=3', () => {
    const result = verifyBaseCase('oddSum', 3)
    expect(result.holds).toBe(true)
  })

  it('geometricSum at n=0', () => {
    const result = verifyBaseCase('geometricSum', 0)
    expect(result.holds).toBe(true)
  })

  it('geometricSum at n=4', () => {
    const result = verifyBaseCase('geometricSum', 4)
    expect(result.holds).toBe(true)
  })

  it('factorialSum at n=1', () => {
    const result = verifyBaseCase('factorialSum', 1)
    expect(result.holds).toBe(true)
  })

  it('factorialSum at n=3', () => {
    const result = verifyBaseCase('factorialSum', 3)
    expect(result.holds).toBe(true)
  })

  it('divisibility at n=1', () => {
    const result = verifyBaseCase('divisibility', 1)
    expect(result.holds).toBe(true)
  })

  it('divisibility at n=5', () => {
    const result = verifyBaseCase('divisibility', 5)
    expect(result.holds).toBe(true)
  })
})
