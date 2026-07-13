import type { CalculationResult } from './types'

const MAX_SAFE_FACTORIAL = 170

export function factorial(n: number): number {
  if (n < 0) throw new Error('Factorial undefined for negative numbers')
  if (n > MAX_SAFE_FACTORIAL) throw new Error(`Factorial overflow: n > ${MAX_SAFE_FACTORIAL}`)
  if (n <= 1) return 1
  let result = 1
  for (let i = 2; i <= n; i++) result *= i
  return result
}

export function permutation(n: number, r: number): number {
  if (r < 0 || n < 0) throw new Error('n and r must be non-negative')
  if (r > n) throw new Error('r cannot exceed n')
  return factorial(n) / factorial(n - r)
}

export function combination(n: number, r: number): number {
  if (r < 0 || n < 0) throw new Error('n and r must be non-negative')
  if (r > n) throw new Error('r cannot exceed n')
  if (r === 0 || r === n) return 1
  const k = Math.min(r, n - r)
  let result = 1
  for (let i = 0; i < k; i++) {
    result = (result * (n - i)) / (i + 1)
  }
  return Math.round(result)
}

export function multisetPermutation(n: number, counts: number[]): number {
  if (n < 0) throw new Error('n must be non-negative')
  if (counts.some((c) => c < 0)) throw new Error('Counts must be non-negative')
  const sum = counts.reduce((a, b) => a + b, 0)
  if (sum !== n) throw new Error('Sum of counts must equal n')
  let denom = 1
  for (const c of counts) {
    denom *= factorial(c)
  }
  return factorial(n) / denom
}

export function combinationWithRep(n: number, r: number): number {
  if (n <= 0) throw new Error('n must be positive')
  if (r < 0) throw new Error('r must be non-negative')
  return combination(n + r - 1, r)
}

export function binomialCoeff(n: number, k: number): number {
  if (k < 0 || n < 0) throw new Error('n and k must be non-negative')
  if (k > n) return 0
  return combination(n, k)
}

export function pascalTriangle(rows: number): number[][] {
  const tri: number[][] = []
  for (let i = 0; i < rows; i++) {
    const row: number[] = []
    for (let j = 0; j <= i; j++) {
      if (j === 0 || j === i) row.push(1)
      else row.push(tri[i - 1][j - 1] + tri[i - 1][j])
    }
    tri.push(row)
  }
  return tri
}

function fmt(n: number): string {
  if (n >= 1e15) return n.toExponential(2)
  return n.toLocaleString('en-US')
}

export function calcPermutation(n: number, r: number): CalculationResult {
  const nf = factorial(n)
  const nrf = factorial(n - r)
  const result = nf / nrf
  return {
    operation: 'permutation',
    formula: 'P(n, r) = n! / (n - r)!',
    result,
    steps: [
      `P(${n}, ${r}) = ${n}! / (${n} - ${r})!`,
      `P(${n}, ${r}) = ${n}! / ${n - r}!`,
      `P(${n}, ${r}) = ${fmt(nf)} / ${fmt(nrf)}`,
      `P(${n}, ${r}) = ${fmt(result)}`,
    ],
    latex: `P(${n},\\,${r}) = \\frac{${n}!}{(${n}-${r})!} = \\frac{${fmt(nf)}}{${fmt(nrf)}} = ${fmt(result)}`,
  }
}

export function calcCombination(n: number, r: number): CalculationResult {
  const result = combination(n, r)
  const nf = factorial(n)
  const rf = factorial(r)
  const nrf = factorial(n - r)
  return {
    operation: 'combination',
    formula: 'C(n, r) = n! / (r! · (n - r)!)',
    result,
    steps: [
      `C(${n}, ${r}) = ${n}! / (${r}! · (${n} - ${r})!)`,
      `C(${n}, ${r}) = ${n}! / (${r}! · ${n - r}!)`,
      `C(${n}, ${r}) = ${fmt(nf)} / (${fmt(rf)} · ${fmt(nrf)})`,
      `C(${n}, ${r}) = ${fmt(nf)} / ${fmt(rf * nrf)}`,
      `C(${n}, ${r}) = ${fmt(result)}`,
    ],
    latex: `\\binom{${n}}{${r}} = \\frac{${n}!}{${r}!\\,(${n}-${r})!} = \\frac{${fmt(nf)}}{${fmt(rf)}\\cdot ${fmt(nrf)}} = ${fmt(result)}`,
  }
}

export function calcMultiset(n: number, counts: number[]): CalculationResult {
  const result = multisetPermutation(n, counts)
  const nf = factorial(n)
  const countLabels = counts.map((c, i) => `n_{${i + 1}}=${c}`)
  const denomParts = counts.map((c) => `${fmt(factorial(c))}`)
  const denomProduct = counts.reduce((acc, c) => acc * factorial(c), 1)
  return {
    operation: 'multiset',
    formula: 'n! / (n₁! · n₂! · ... · nₖ!)',
    result,
    steps: [
      `Total items n = ${n}`,
      `Counts: ${countLabels.join(', ')}`,
      `${n}! / (${denomParts.join(' · ')})`,
      `${fmt(nf)} / ${fmt(denomProduct)}`,
      `Result = ${fmt(result)}`,
    ],
    latex: `\\frac{${n}!}{${counts.map((c) => `${c}!`).join('\\cdot ')}} = \\frac{${fmt(nf)}}{${fmt(denomProduct)}} = ${fmt(result)}`,
  }
}

export function calcCombinationRep(n: number, r: number): CalculationResult {
  const result = combinationWithRep(n, r)
  const combined = n + r - 1
  return {
    operation: 'combinationRep',
    formula: 'C(n + r - 1, r)',
    result,
    steps: [
      `C(${n} + ${r} - 1, ${r})`,
      `C(${combined}, ${r})`,
      `Result = ${fmt(result)}`,
    ],
    latex: `\\binom{${n}+${r}-1}{${r}} = \\binom{${combined}}{${r}} = ${fmt(result)}`,
  }
}

export function calcBinomialCoeff(n: number, k: number): CalculationResult {
  const result = binomialCoeff(n, k)
  const nf = factorial(n)
  const kf = factorial(k)
  const nkf = factorial(n - k)
  return {
    operation: 'binomialCoeff',
    formula: 'C(n, k) = n! / (k! · (n - k)!)',
    result,
    steps: [
      `C(${n}, ${k}) = ${n}! / (${k}! · ${n - k}!)`,
      `C(${n}, ${k}) = ${fmt(nf)} / (${fmt(kf)} · ${fmt(nkf)})`,
      `C(${n}, ${k}) = ${fmt(result)}`,
    ],
    latex: `\\binom{${n}}{${k}} = \\frac{${n}!}{${k}!\\,(${n}-${k})!} = ${fmt(result)}`,
  }
}
