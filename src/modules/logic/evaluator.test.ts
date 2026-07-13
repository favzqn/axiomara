import { describe, it, expect } from 'vitest'
import { evaluate, generateTruthTable } from './evaluator'
import { parseExpression } from './parser'
import type { LogicalVar } from './types'

describe('evaluate', () => {
  it('evaluates AND', () => {
    const expr = parseExpression('P∧Q')
    expect(evaluate(expr, { P: true, Q: true, R: false, S: false })).toBe(true)
    expect(evaluate(expr, { P: true, Q: false, R: false, S: false })).toBe(false)
  })

  it('evaluates OR', () => {
    const expr = parseExpression('P∨Q')
    expect(evaluate(expr, { P: false, Q: false, R: false, S: false })).toBe(false)
    expect(evaluate(expr, { P: true, Q: false, R: false, S: false })).toBe(true)
  })

  it('evaluates NOT', () => {
    const expr = parseExpression('¬P')
    expect(evaluate(expr, { P: true, Q: false, R: false, S: false })).toBe(false)
    expect(evaluate(expr, { P: false, Q: false, R: false, S: false })).toBe(true)
  })
})

describe('generateTruthTable', () => {
  it('P∧Q: 4 rows, only TT→T', () => {
    const table = generateTruthTable(parseExpression('P∧Q'), ['P', 'Q'] as LogicalVar[])
    expect(table.rows).toHaveLength(4)
    expect(table.rows[3].P).toBe(true)
    expect(table.rows[3].Q).toBe(true)
    expect(table.rows[3].result).toBe(true)
    expect(table.rows.filter(r => r.result)).toHaveLength(1)
  })

  it('P∨Q: 4 rows, only FF→F', () => {
    const table = generateTruthTable(parseExpression('P∨Q'), ['P', 'Q'] as LogicalVar[])
    expect(table.rows).toHaveLength(4)
    const falses = table.rows.filter(r => !r.result)
    expect(falses).toHaveLength(1)
    expect(falses[0].P).toBe(false)
    expect(falses[0].Q).toBe(false)
  })

  it('P→Q: 4 rows, only TF→F', () => {
    const table = generateTruthTable(parseExpression('P→Q'), ['P', 'Q'] as LogicalVar[])
    expect(table.rows).toHaveLength(4)
    const falses = table.rows.filter(r => !r.result)
    expect(falses).toHaveLength(1)
    expect(falses[0].P).toBe(true)
    expect(falses[0].Q).toBe(false)
  })

  it('¬P: 2 rows', () => {
    const table = generateTruthTable(parseExpression('¬P'), ['P'] as LogicalVar[])
    expect(table.rows).toHaveLength(2)
    expect(table.rows[0].P).toBe(false)
    expect(table.rows[0].result).toBe(true)
    expect(table.rows[1].P).toBe(true)
    expect(table.rows[1].result).toBe(false)
  })

  it('P∨¬P is tautology', () => {
    const table = generateTruthTable(parseExpression('P∨¬P'), ['P'] as LogicalVar[])
    expect(table.rows.every(r => r.result)).toBe(true)
  })

  it('P∧¬P is contradiction', () => {
    const table = generateTruthTable(parseExpression('P∧¬P'), ['P'] as LogicalVar[])
    expect(table.rows.every(r => !r.result)).toBe(true)
  })
})
