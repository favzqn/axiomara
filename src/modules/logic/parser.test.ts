import { describe, it, expect } from 'vitest'
import { parseExpression, exprToString, getVariables } from './parser'

describe('parseExpression', () => {
  it('parses simple variables', () => {
    for (const v of ['P', 'Q', 'R', 'S']) {
      const expr = parseExpression(v)
      expect(expr).toEqual({ type: 'var', name: v })
    }
  })

  it('parses negation with ¬', () => {
    const expr = parseExpression('¬P')
    expect(expr).toEqual({ type: 'neg', child: { type: 'var', name: 'P' } })
  })

  it('parses negation with !(P)', () => {
    const expr = parseExpression('!(P)')
    expect(expr).toEqual({ type: 'neg', child: { type: 'var', name: 'P' } })
  })

  it('parses AND', () => {
    const expr = parseExpression('P∧Q')
    expect(expr.type).toBe('op')
    if (expr.type === 'op') {
      expect(expr.op).toBe('AND')
      expect(expr.left).toEqual({ type: 'var', name: 'P' })
      expect(expr.right).toEqual({ type: 'var', name: 'Q' })
    }
  })

  it('parses OR', () => {
    const expr = parseExpression('P∨Q')
    expect(expr.type).toBe('op')
    if (expr.type === 'op') expect(expr.op).toBe('OR')
  })

  it('parses IMPLIES', () => {
    const expr = parseExpression('P→Q')
    expect(expr.type).toBe('op')
    if (expr.type === 'op') expect(expr.op).toBe('IMPLIES')
  })

  it('parses BICONDITIONAL', () => {
    const expr = parseExpression('P↔Q')
    expect(expr.type).toBe('op')
    if (expr.type === 'op') expect(expr.op).toBe('BICONDITIONAL')
  })

  it('parses XOR', () => {
    const expr = parseExpression('P⊕Q')
    expect(expr.type).toBe('op')
    if (expr.type === 'op') expect(expr.op).toBe('XOR')
  })

  it('parses complex expression (P∧Q)→R', () => {
    const expr = parseExpression('(P∧Q)→R')
    expect(expr.type).toBe('op')
    if (expr.type === 'op') {
      expect(expr.op).toBe('IMPLIES')
      expect(expr.left.type).toBe('op')
      expect(expr.right).toEqual({ type: 'var', name: 'R' })
    }
  })

  it('parses ¬(P∨Q)∧S', () => {
    const expr = parseExpression('¬(P∨Q)∧S')
    expect(expr.type).toBe('op')
    if (expr.type === 'op') {
      expect(expr.op).toBe('AND')
      expect(expr.left.type).toBe('neg')
      expect(expr.right).toEqual({ type: 'var', name: 'S' })
    }
  })

  it('throws on mismatched parentheses', () => {
    expect(() => parseExpression('(P∧Q')).toThrow()
  })

  it('throws on unknown token', () => {
    expect(() => parseExpression('P∧Z')).toThrow()
  })
})

describe('exprToString', () => {
  it('roundtrips simple variable', () => {
    const expr = parseExpression('P')
    expect(exprToString(expr)).toBe('P')
  })

  it('roundtrips negation', () => {
    const expr = parseExpression('¬P')
    expect(exprToString(expr)).toBe('¬P')
  })

  it('roundtrips binary op', () => {
    const expr = parseExpression('P∧Q')
    expect(exprToString(expr)).toBe('P ∧ Q')
  })

  it('roundtrips complex expression', () => {
    const expr = parseExpression('(P∧Q)→R')
    const str = exprToString(expr)
    expect(str).toContain('→')
    expect(str).toContain('∧')
  })
})

describe('getVariables', () => {
  it('extracts single variable', () => {
    const expr = parseExpression('P')
    expect(getVariables(expr)).toEqual(['P'])
  })

  it('extracts multiple variables', () => {
    const expr = parseExpression('P∧Q∨R')
    expect(getVariables(expr).sort()).toEqual(['P', 'Q', 'R'])
  })

  it('deduplicates variables', () => {
    const expr = parseExpression('(P∧Q)∨(P∧Q)')
    expect(getVariables(expr)).toEqual(['P', 'Q'])
  })
})
