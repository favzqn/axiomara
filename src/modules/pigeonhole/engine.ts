import type { PigeonholeResult, ExampleProblem } from './types'

export function checkPigeonhole(items: number, containers: number): PigeonholeResult {
  if (items <= 0 || containers <= 0) {
    return { pigeonholes: 0, holds: false, explanation: 'Items and containers must be positive.' }
  }
  const min = Math.ceil(items / containers)
  const holds = items > containers
  return {
    pigeonholes: min,
    holds,
    explanation: holds
      ? `${items} items into ${containers} containers → at least one container has ≥ ${min} items.`
      : `${items} items into ${containers} containers → no overflow guaranteed (${items} ≤ ${containers}).`,
  }
}

export function findMinPigeons(n: number, k: number): number {
  if (n <= 0 || k <= 0) return 0
  return Math.ceil(n / k)
}

export function generalizedPigeonhole(n: number, k: number, r: number): boolean {
  if (n <= 0 || k <= 0) return false
  return Math.ceil(n / k) >= r
}

export function generateExamples(): ExampleProblem[] {
  return [
    {
      problem: 'In a group of 367 people, at least how many share a birthday?',
      solution:
        'There are 366 possible birthdays (including Feb 29). By pigeonhole: ⌈367/366⌉ = 2. At least 2 people share a birthday.',
      answer: 2,
    },
    {
      problem: 'A drawer has 10 black and 10 white socks. How many must you pull (blindly) to guarantee a matching pair?',
      solution:
        '3 socks, 2 colors (pigeonholes). By pigeonhole, ⌈3/2⌉ = 2 → at least 2 of the same color. So 3 socks guarantee a pair.',
      answer: 3,
    },
    {
      problem: 'A bag contains 5 red, 4 blue, and 3 green marbles. How many must you draw to guarantee 3 of the same color?',
      solution:
        'Worst case: 2 red + 2 blue + 2 green = 6 marbles without 3 of any color. The 7th marble forces a triple. ⌈7/3⌉ = 3 guaranteed.',
      answer: 7,
    },
    {
      problem: 'How many students must be in a class to guarantee at least 2 have the same score on a 0–100 scale?',
      solution:
        'There are 101 possible scores (0 through 100). By pigeonhole, 102 students guarantee a duplicate score.',
      answer: 102,
    },
    {
      problem: 'Among any 5 points inside a unit square, prove that at least two are within distance √2/2.',
      solution:
        'Divide the square into 4 sub-squares of side 1/2. Diagonal = √2/2. 5 points, 4 sub-squares → pigeonhole gives 2 in same sub-square, distance ≤ √2/2.',
      answer: 5,
    },
    {
      problem: 'In any set of n+1 integers from {1, 2, …, 2n}, must two be consecutive?',
      solution:
        'Partition {1..2n} into n pairs: {1,2}, {3,4}, …, {2n-1,2n}. Choose n+1 integers → pigeonhole → two from same pair → consecutive.',
      answer: 1,
    },
  ]
}
