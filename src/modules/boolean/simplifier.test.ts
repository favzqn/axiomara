import { describe, it, expect } from 'vitest'
import { parseBoolExpr, evaluateBoolExpr, simplify } from './simplifier'

describe('parseBoolExpr', () => {
  it('parses single variable', () => {
    const expr = parseBoolExpr('A')
    expect(expr).toEqual({ type: 'var', name: 'A', complement: false })
  })

  it('parses product AB', () => {
    const expr = parseBoolExpr('AB')
    expect(expr.type).toBe('and')
  })

  it('parses sum A+B', () => {
    const expr = parseBoolExpr('A+B')
    expect(expr.type).toBe('or')
  })

  it('parses complement A\'', () => {
    const expr = parseBoolExpr("A'")
    expect(expr).toEqual({ type: 'var', name: 'A', complement: true })
  })

  it('parses product with complement AB\'', () => {
    const expr = parseBoolExpr("AB'")
    expect(expr.type).toBe('and')
  })

  it('parses AB + A\'C', () => {
    const expr = parseBoolExpr("AB+A'C")
    expect(expr.type).toBe('or')
    if (expr.type === 'or') {
      expect(expr.left.type).toBe('and')
      expect(expr.right.type).toBe('and')
    }
  })

  it('throws on unknown character', () => {
    expect(() => parseBoolExpr('X+Y')).toThrow()
  })
})

describe('evaluateBoolExpr', () => {
  it('evaluates A=1', () => {
    expect(evaluateBoolExpr(parseBoolExpr('A'), { A: true })).toBe(true)
    expect(evaluateBoolExpr(parseBoolExpr('A'), { A: false })).toBe(false)
  })

  it('evaluates A\' with complement', () => {
    expect(evaluateBoolExpr(parseBoolExpr("A'"), { A: true })).toBe(false)
    expect(evaluateBoolExpr(parseBoolExpr("A'"), { A: false })).toBe(true)
  })

  it('evaluates AB', () => {
    const expr = parseBoolExpr('AB')
    expect(evaluateBoolExpr(expr, { A: true, B: true })).toBe(true)
    expect(evaluateBoolExpr(expr, { A: true, B: false })).toBe(false)
  })

  it('evaluates A+B', () => {
    const expr = parseBoolExpr('A+B')
    expect(evaluateBoolExpr(expr, { A: false, B: false })).toBe(false)
    expect(evaluateBoolExpr(expr, { A: true, B: false })).toBe(true)
  })

  it('evaluates AB+A\'C', () => {
    const expr = parseBoolExpr("AB+A'C")
    expect(evaluateBoolExpr(expr, { A: true, B: true, C: false })).toBe(true)
    expect(evaluateBoolExpr(expr, { A: false, B: false, C: true })).toBe(true)
    expect(evaluateBoolExpr(expr, { A: true, B: false, C: false })).toBe(false)
  })
})

describe('simplify', () => {
  it('simplifies A+A → (A) (idempotent)', () => {
    const steps = simplify(parseBoolExpr('A+A'))
    const final = steps[steps.length - 1]
    expect(final.to).toBe('(A)')
  })

  it('simplifies AA\' → 0 (complement)', () => {
    const steps = simplify(parseBoolExpr("AA'"))
    const final = steps[steps.length - 1]
    expect(final.to).toBe('0')
  })

  it('simplifies A+AA\' → A (complement then null law)', () => {
    const steps = simplify(parseBoolExpr("A+AA'"))
    const final = steps[steps.length - 1]
    expect(final.to).toBe('A')
  })

  it('returns at least one step (original)', () => {
    const steps = simplify(parseBoolExpr('AB'))
    expect(steps.length).toBeGreaterThanOrEqual(1)
    expect(steps[0].law).toBe('Original expression')
  })
})
