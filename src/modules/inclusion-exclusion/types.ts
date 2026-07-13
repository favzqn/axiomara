export type DivisibleInput = {
  n: number
  divisors: number[]
}

export type DivisibleResult = {
  count: number
  terms: { value: number; sign: number; description: string }[]
}

export type DerangementStep = {
  step: string
  value: number
}
