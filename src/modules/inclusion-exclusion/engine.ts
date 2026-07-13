import type { DivisibleResult, DerangementStep } from './types'

export function inclusionExclusion2(setA: number, setB: number, intersectionAB: number): number {
  return setA + setB - intersectionAB
}

export function inclusionExclusion3(
  setA: number,
  setB: number,
  setC: number,
  ab: number,
  ac: number,
  bc: number,
  abc: number
): number {
  return setA + setB + setC - ab - ac - bc + abc
}

export function countDivisible(n: number, divisors: number[]): DivisibleResult {
  const terms: DivisibleResult['terms'] = []
  let count = 0

  function lcm(a: number, b: number): number {
    return Math.abs(a * b) / gcd(a, b)
  }

  function gcd(a: number, b: number): number {
    while (b) { [a, b] = [b, a % b] }
    return a
  }

  const subsets = 1 << divisors.length
  for (let mask = 1; mask < subsets; mask++) {
    let currentLcm = 1
    let bits = 0
    for (let i = 0; i < divisors.length; i++) {
      if (mask & (1 << i)) {
        currentLcm = lcm(currentLcm, divisors[i])
        bits++
      }
    }
    const sign = bits % 2 === 1 ? 1 : -1
    const termValue = Math.floor(n / currentLcm)
    count += sign * termValue
    terms.push({
      value: termValue,
      sign,
      description: `${sign > 0 ? '+' : '−'} ⌊${n}/${currentLcm}⌋ = ${sign > 0 ? '' : '−'}${termValue}`,
    })
  }

  return { count, terms }
}

export function derangements(n: number): number {
  if (n === 0) return 1
  if (n === 1) return 0
  let prev2 = 1
  let prev1 = 0
  for (let i = 2; i <= n; i++) {
    const current = (i - 1) * (prev1 + prev2)
    prev2 = prev1
    prev1 = current
  }
  return prev1
}

export function derangementsSteps(n: number): DerangementStep[] {
  const steps: DerangementStep[] = []
  steps.push({ step: `D(0) = 1`, value: 1 })
  if (n === 0) return steps
  steps.push({ step: `D(1) = 0`, value: 0 })
  if (n === 1) return steps
  let prev2 = 1
  let prev1 = 0
  for (let i = 2; i <= n; i++) {
    const current = (i - 1) * (prev1 + prev2)
    steps.push({ step: `D(${i}) = (${i}-1)(D(${i - 1}) + D(${i - 2})) = ${i - 1}(${prev1} + ${prev2}) = ${current}`, value: current })
    prev2 = prev1
    prev1 = current
  }
  return steps
}
