import type { CharacteristicResult, HanoiResult, SequenceEntry } from './types'

export function solveLinearHomogeneous2(
  _a1: number,
  _a2: number,
  r1: number,
  r2: number
): { formula: string; latex: string; values: number[] } {
  let alpha: number
  let beta: number

  if (r1 === r2) {
    alpha = 1
    beta = 1
  } else {
    alpha = 1 / (r1 - r2)
    beta = -alpha
  }

  const values = Array.from({ length: 10 }, (_, n) => {
    if (r1 === r2) {
      return (alpha + beta * n) * Math.pow(r1, n)
    }
    return alpha * Math.pow(r1, n) + beta * Math.pow(r2, n)
  })

  return {
    formula: r1 === r2
      ? `(α + βn) · ${r1}^n`
      : `α · ${r1}^n + β · ${r2}^n`,
    latex: r1 === r2
      ? `(\\alpha + \\beta n) \\cdot ${r1}^n`
      : `\\alpha \\cdot ${r1}^n + \\beta \\cdot ${r2}^n`,
    values,
  }
}

export function fibonacci(n: number): number {
  if (n <= 0) return 0
  if (n === 1) return 1
  let a = 0
  let b = 1
  for (let i = 2; i <= n; i++) {
    const tmp = a + b
    a = b
    b = tmp
  }
  return b
}

export function fibonacciSequence(n: number): number[] {
  const seq: number[] = []
  for (let i = 0; i <= n; i++) {
    seq.push(fibonacci(i))
  }
  return seq
}

export function solveByIteration(
  _relation: string,
  initial: number[],
  n: number
): SequenceEntry[] {
  const seq = [...initial]
  const steps: SequenceEntry[] = []

  for (let i = 0; i < initial.length; i++) {
    steps.push({ step: `a(${i}) = ${initial[i]} (initial)`, value: initial[i] })
  }

  for (let i = initial.length; i <= n; i++) {
    let val = 0
    for (let j = 0; j < initial.length; j++) {
      val += seq[seq.length - 1 - j]
    }
    seq.push(val)
    steps.push({ step: `a(${i}) = sum of previous ${initial.length} terms = ${val}`, value: val })
  }

  return steps
}

export function characteristicEquation(a1: number, a2: number): CharacteristicResult {
  const b = -a1
  const c = -a2
  const discriminant = b * b - 4 * c

  if (discriminant > 0) {
    const r1 = (-b + Math.sqrt(discriminant)) / 2
    const r2 = (-b - Math.sqrt(discriminant)) / 2
    return {
      roots: [r1, r2],
      type: 'Two distinct real roots',
      formula: `a(n) = α·(${r1.toFixed(4)})^n + β·(${r2.toFixed(4)})^n`,
      latex: `r^2 ${a1 > 0 ? '-' : '+'} ${Math.abs(a1)}r ${a2 > 0 ? '-' : '+'} ${Math.abs(a2)} = 0 \\;\\Rightarrow\\; r_1 \\approx ${r1.toFixed(4)},\\; r_2 \\approx ${r2.toFixed(4)}`,
    }
  } else if (discriminant === 0) {
    const r = -b / 2
    return {
      roots: [r],
      type: 'Repeated root',
      formula: `a(n) = (α + βn)·(${r})^n`,
      latex: `r^2 ${a1 > 0 ? '-' : '+'} ${Math.abs(a1)}r ${a2 > 0 ? '-' : '+'} ${Math.abs(a2)} = 0 \\;\\Rightarrow\\; r = ${r} \\text{ (repeated)}`,
    }
  } else {
    const realPart = -b / 2
    const imagPart = Math.sqrt(-discriminant) / 2
    return {
      roots: [realPart, imagPart],
      type: 'Complex conjugate roots',
      formula: `a(n) = R^n(α·cos(nθ) + β·sin(nθ))`,
      latex: `r = ${realPart.toFixed(2)} \\pm ${imagPart.toFixed(2)}i \\;\\Rightarrow\\; a_n = R^n(\\alpha\\cos n\\theta + \\beta\\sin n\\theta)`,
    }
  }
}

export function towerOfHanoi(n: number): HanoiResult {
  const moves: { from: number; to: number; disk: number }[] = []

  function hanoi(disk: number, from: number, to: number, aux: number) {
    if (disk === 0) return
    hanoi(disk - 1, from, aux, to)
    moves.push({ from, to, disk })
    hanoi(disk - 1, aux, to, from)
  }

  hanoi(n, 1, 3, 2)
  return { moves, totalMoves: moves.length }
}
