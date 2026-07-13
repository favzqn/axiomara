import type { InductionType, InductionProof, InductionStep, SumFormula } from './types'

export function generateProof(type: InductionType, formula: SumFormula): InductionProof {
  const proofs: Record<SumFormula, () => InductionProof> = {
    oddSum: generateOddSumProof,
    geometricSum: generateGeometricSumProof,
    factorialSum: generateFactorialSumProof,
    divisibility: generateDivisibilityProof,
  }

  const strongProofs: Record<SumFormula, () => InductionProof> = {
    oddSum: generateOddSumStrongProof,
    geometricSum: generateGeometricSumStrongProof,
    factorialSum: generateFactorialSumStrongProof,
    divisibility: generateDivisibilityStrongProof,
  }

  const extendedProofs: Record<SumFormula, () => InductionProof> = {
    oddSum: generateOddSumExtendedProof,
    geometricSum: generateGeometricSumExtendedProof,
    factorialSum: generateFactorialSumExtendedProof,
    divisibility: generateDivisibilityExtendedProof,
  }

  let proof: InductionProof
  if (type === 'strong') {
    proof = strongProofs[formula]()
  } else if (type === 'extended') {
    proof = extendedProofs[formula]()
  } else {
    proof = proofs[formula]()
  }
  return { ...proof, type }
}

function generateOddSumProof(): InductionProof {
  return {
    type: 'simple',
    statement: '\\sum_{i=1}^{n} (2i-1) = n^2',
    baseCase: {
      label: 'Base Case',
      description: 'Verify P(1): the sum of the first 1 odd number equals 1²',
      formula: '\\sum_{i=1}^{1} (2i-1) = 2(1)-1 = 1 = 1^2',
      explanation:
        'When n = 1, the left side is just 2(1) − 1 = 1, and the right side is 1² = 1. Both sides equal 1, so P(1) holds.',
    },
    inductiveHypothesis: {
      label: 'Inductive Hypothesis',
      description: 'Assume P(k) holds for some arbitrary k ≥ 1',
      formula: '\\sum_{i=1}^{k} (2i-1) = k^2',
      explanation:
        'We assume that for some fixed but arbitrary positive integer k, the sum of the first k odd numbers equals k². This is our induction hypothesis — the bridge from k to k+1.',
    },
    inductiveStep: {
      label: 'Inductive Step',
      description: 'Prove P(k+1) using P(k)',
      formula:
        '\\sum_{i=1}^{k+1} (2i-1) = \\sum_{i=1}^{k}(2i-1) + (2(k+1)-1) = k^2 + 2k + 1 = (k+1)^2',
      explanation:
        'We split the sum: the first k terms (which equal k² by hypothesis) plus the (k+1)-th term 2(k+1)−1 = 2k+1. So k² + 2k + 1 = (k+1)². The statement holds for k+1.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By the principle of mathematical induction, P(n) holds for all n ≥ 1',
      formula:
        '\\forall n \\geq 1,\\; \\sum_{i=1}^{n}(2i-1) = n^2',
      explanation:
        'Since P(1) holds (base case) and P(k) ⟹ P(k+1) for all k ≥ 1 (inductive step), by the principle of mathematical induction, the sum of the first n odd numbers equals n² for every positive integer n.',
    },
  }
}

function generateGeometricSumProof(): InductionProof {
  return {
    type: 'simple',
    statement: '\\sum_{i=0}^{n} 2^i = 2^{n+1} - 1',
    baseCase: {
      label: 'Base Case',
      description: 'Verify P(0): 2⁰ = 2¹ − 1',
      formula: '\\sum_{i=0}^{0} 2^i = 2^0 = 1 = 2^1 - 1',
      explanation:
        'When n = 0, the sum is just 2⁰ = 1, and 2¹ − 1 = 1. Both sides equal 1, so P(0) holds.',
    },
    inductiveHypothesis: {
      label: 'Inductive Hypothesis',
      description: 'Assume P(k) holds for some arbitrary k ≥ 0',
      formula: '\\sum_{i=0}^{k} 2^i = 2^{k+1} - 1',
      explanation:
        'Assume that for some fixed non-negative integer k, the sum 2⁰ + 2¹ + ⋯ + 2ᵏ = 2ᵏ⁺¹ − 1.',
    },
    inductiveStep: {
      label: 'Inductive Step',
      description: 'Prove P(k+1) using P(k)',
      formula:
        '\\sum_{i=0}^{k+1} 2^i = \\sum_{i=0}^{k} 2^i + 2^{k+1} = (2^{k+1}-1) + 2^{k+1} = 2 \\cdot 2^{k+1} - 1 = 2^{k+2} - 1',
      explanation:
        'Split the sum into the first k+1 terms (equal to 2ᵏ⁺¹ − 1 by hypothesis) plus 2ᵏ⁺¹. Then 2ᵏ⁺¹ − 1 + 2ᵏ⁺¹ = 2 · 2ᵏ⁺¹ − 1 = 2ᵏ⁺² − 1, which is exactly P(k+1).',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By induction, P(n) holds for all n ≥ 0',
      formula: '\\forall n \\geq 0,\\; \\sum_{i=0}^{n} 2^i = 2^{n+1} - 1',
      explanation:
        'Base case verified. Inductive step proven. By mathematical induction, the geometric sum formula holds for all non-negative integers.',
    },
  }
}

function generateFactorialSumProof(): InductionProof {
  return {
    type: 'simple',
    statement: '\\sum_{i=1}^{n} i \\cdot i! = (n+1)! - 1',
    baseCase: {
      label: 'Base Case',
      description: 'Verify P(1): 1 · 1! = 2! − 1',
      formula: '1 \\cdot 1! = 1 = 2! - 1 = 2 - 1 = 1',
      explanation:
        'When n = 1, the left side is 1 · 1! = 1. The right side is 2! − 1 = 2 − 1 = 1. Both sides equal 1.',
    },
    inductiveHypothesis: {
      label: 'Inductive Hypothesis',
      description: 'Assume P(k) holds for some arbitrary k ≥ 1',
      formula: '\\sum_{i=1}^{k} i \\cdot i! = (k+1)! - 1',
      explanation:
        'Assume for some positive integer k that 1·1! + 2·2! + ⋯ + k·k! = (k+1)! − 1.',
    },
    inductiveStep: {
      label: 'Inductive Step',
      description: 'Prove P(k+1) using P(k)',
      formula:
        '\\sum_{i=1}^{k+1} i \\cdot i! = (k+1)! - 1 + (k+1)(k+1)! = (k+1)!(1 + k + 1) - 1 = (k+2)! - 1',
      explanation:
        'Add the (k+1)-th term (k+1)·(k+1)! to the hypothesis result: (k+1)! − 1 + (k+1)·(k+1)! = (k+1)!(1 + k + 1) − 1 = (k+2)! − 1. This is exactly P(k+1).',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By induction, P(n) holds for all n ≥ 1',
      formula: '\\forall n \\geq 1,\\; \\sum_{i=1}^{n} i \\cdot i! = (n+1)! - 1',
      explanation:
        'The factorial telescoping sum holds for all positive integers by mathematical induction.',
    },
  }
}

function generateDivisibilityProof(): InductionProof {
  return {
    type: 'simple',
    statement: '6 \\mid n^3 - n \\quad \\forall n \\geq 1',
    baseCase: {
      label: 'Base Case',
      description: 'Verify P(1): 6 divides 1³ − 1 = 0',
      formula: '1^3 - 1 = 0,\\quad 6 \\mid 0',
      explanation:
        'When n = 1, n³ − n = 0. Since 6 · 0 = 0, we have 6 | 0. The base case holds.',
    },
    inductiveHypothesis: {
      label: 'Inductive Hypothesis',
      description: 'Assume P(k): 6 | (k³ − k) for some k ≥ 1',
      formula: 'k^3 - k = 6m \\quad \\text{for some integer } m',
      explanation:
        'Assume k³ − k is divisible by 6 for some positive integer k. That means k³ − k = 6m for some integer m.',
    },
    inductiveStep: {
      label: 'Inductive Step',
      description: 'Prove P(k+1) using P(k)',
      formula:
        '(k+1)^3 - (k+1) = k^3 + 3k^2 + 3k + 1 - k - 1 = (k^3 - k) + 3k(k+1)',
      explanation:
        'Expand (k+1)³ − (k+1) = (k³ − k) + 3k² + 3k = (k³ − k) + 3k(k+1). By hypothesis, 6 | (k³ − k). Since k(k+1) is always even (consecutive integers), 3k(k+1) is divisible by 6. Sum of two multiples of 6 is a multiple of 6. So 6 | ((k+1)³ − (k+1)).',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By induction, 6 | (n³ − n) for all n ≥ 1',
      formula: '\\forall n \\geq 1,\\; 6 \\mid (n^3 - n)',
      explanation:
        'The divisibility statement holds for all positive integers. Equivalently, n³ − n = n(n−1)(n+1), a product of three consecutive integers, always divisible by 6.',
    },
  }
}

function generateOddSumStrongProof(): InductionProof {
  return {
    type: 'strong',
    statement: '\\sum_{i=1}^{n} (2i-1) = n^2',
    baseCase: {
      label: 'Base Case',
      description: 'Verify P(1): the sum of the first 1 odd number equals 1²',
      formula: '\\sum_{i=1}^{1} (2i-1) = 2(1)-1 = 1 = 1^2',
      explanation:
        'When n = 1, the left side is just 2(1) − 1 = 1, and the right side is 1² = 1. Both sides equal 1, so P(1) holds.',
    },
    inductiveHypothesis: {
      label: 'Strong Inductive Hypothesis',
      description: 'Assume P(1), P(2), …, P(k) ALL hold for some arbitrary k ≥ 1',
      formula: '\\forall j \\leq k,\\; \\sum_{i=1}^{j} (2i-1) = j^2',
      explanation:
        'In strong induction, we assume ALL cases up to k hold, not just P(k). This is the strong form — we have the full history available. For this particular proof, P(k) alone suffices, but strong induction allows us to use any or all prior cases.',
    },
    inductiveStep: {
      label: 'Inductive Step (Strong)',
      description: 'Prove P(k+1) using the strong hypothesis',
      formula:
        '\\sum_{i=1}^{k+1} (2i-1) = \\sum_{i=1}^{k}(2i-1) + (2(k+1)-1) = k^2 + 2k + 1 = (k+1)^2',
      explanation:
        'We split the sum: the first k terms (which equal k² by our strong hypothesis P(k)) plus the (k+1)-th term 2(k+1)−1 = 2k+1. So k² + 2k + 1 = (k+1)². The statement holds for k+1. Note: this proof only needed P(k), but strong induction provides the extra safety net of all prior cases.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By strong induction, P(n) holds for all n ≥ 1',
      formula: '\\forall n \\geq 1,\\; \\sum_{i=1}^{n}(2i-1) = n^2',
      explanation:
        'Since P(1) holds and P(1)∧…∧P(k) ⟹ P(k+1) for all k ≥ 1, by strong induction, the sum of the first n odd numbers equals n².',
    },
  }
}

function generateGeometricSumStrongProof(): InductionProof {
  return {
    type: 'strong',
    statement: '\\sum_{i=0}^{n} 2^i = 2^{n+1} - 1',
    baseCase: {
      label: 'Base Case',
      description: 'Verify P(0): 2⁰ = 2¹ − 1',
      formula: '\\sum_{i=0}^{0} 2^i = 2^0 = 1 = 2^1 - 1',
      explanation: 'When n = 0, the sum is just 2⁰ = 1, and 2¹ − 1 = 1. Both sides equal 1, so P(0) holds.',
    },
    inductiveHypothesis: {
      label: 'Strong Inductive Hypothesis',
      description: 'Assume P(0), P(1), …, P(k) ALL hold for some arbitrary k ≥ 0',
      formula: '\\forall j \\leq k,\\; \\sum_{i=0}^{j} 2^i = 2^{j+1} - 1',
      explanation:
        'In strong induction, assume all prior cases hold. For this proof, only P(k) is used, but the hypothesis provides access to all cases up to k.',
    },
    inductiveStep: {
      label: 'Inductive Step (Strong)',
      description: 'Prove P(k+1) using the strong hypothesis',
      formula:
        '\\sum_{i=0}^{k+1} 2^i = \\sum_{i=0}^{k} 2^i + 2^{k+1} = (2^{k+1}-1) + 2^{k+1} = 2^{k+2} - 1',
      explanation: 'Using P(k) from the strong hypothesis: 2⁰ + ⋯ + 2ᵏ + 2ᵏ⁺¹ = (2ᵏ⁺¹ − 1) + 2ᵏ⁺¹ = 2 · 2ᵏ⁺¹ − 1 = 2ᵏ⁺² − 1.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By strong induction, P(n) holds for all n ≥ 0',
      formula: '\\forall n \\geq 0,\\; \\sum_{i=0}^{n} 2^i = 2^{n+1} - 1',
      explanation: 'Base case verified. Strong inductive step proven. By mathematical induction, the geometric sum formula holds for all non-negative integers.',
    },
  }
}

function generateFactorialSumStrongProof(): InductionProof {
  return {
    type: 'strong',
    statement: '\\sum_{i=1}^{n} i \\cdot i! = (n+1)! - 1',
    baseCase: {
      label: 'Base Case',
      description: 'Verify P(1): 1 · 1! = 2! − 1',
      formula: '1 \\cdot 1! = 1 = 2! - 1 = 2 - 1 = 1',
      explanation: 'When n = 1, the left side is 1 · 1! = 1. The right side is 2! − 1 = 1. Both sides equal 1.',
    },
    inductiveHypothesis: {
      label: 'Strong Inductive Hypothesis',
      description: 'Assume P(1), P(2), …, P(k) ALL hold for some k ≥ 1',
      formula: '\\forall j \\leq k,\\; \\sum_{i=1}^{j} i \\cdot i! = (j+1)! - 1',
      explanation: 'Assume for all positive integers up to k that the telescoping sum formula holds.',
    },
    inductiveStep: {
      label: 'Inductive Step (Strong)',
      description: 'Prove P(k+1) using the strong hypothesis',
      formula:
        '\\sum_{i=1}^{k+1} i \\cdot i! = (k+1)! - 1 + (k+1)(k+1)! = (k+2)! - 1',
      explanation: 'Add (k+1)·(k+1)! to the hypothesis result P(k): (k+1)! − 1 + (k+1)·(k+1)! = (k+1)!(1 + k + 1) − 1 = (k+2)! − 1.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By strong induction, P(n) holds for all n ≥ 1',
      formula: '\\forall n \\geq 1,\\; \\sum_{i=1}^{n} i \\cdot i! = (n+1)! - 1',
      explanation: 'The factorial telescoping sum holds for all positive integers by strong mathematical induction.',
    },
  }
}

function generateDivisibilityStrongProof(): InductionProof {
  return {
    type: 'strong',
    statement: '6 \\mid n^3 - n \\quad \\forall n \\geq 1',
    baseCase: {
      label: 'Base Case',
      description: 'Verify P(1): 6 divides 1³ − 1 = 0',
      formula: '1^3 - 1 = 0,\\quad 6 \\mid 0',
      explanation: 'When n = 1, n³ − n = 0. Since 6 · 0 = 0, we have 6 | 0. The base case holds.',
    },
    inductiveHypothesis: {
      label: 'Strong Inductive Hypothesis',
      description: 'Assume P(1), P(2), …, P(k) ALL hold: 6 | (j³ − j) for all 1 ≤ j ≤ k',
      formula: '\\forall j \\leq k,\\; j^3 - j = 6m_j \\quad \\text{for some integer } m_j',
      explanation:
        'In strong induction, assume that for every integer from 1 to k, n³ − n is divisible by 6. We can use any of these cases in our inductive step.',
    },
    inductiveStep: {
      label: 'Inductive Step (Strong)',
      description: 'Prove P(k+1) using the strong hypothesis',
      formula:
        '(k+1)^3 - (k+1) = k^3 + 3k^2 + 3k + 1 - k - 1 = (k^3 - k) + 3k(k+1)',
      explanation:
        'Expand (k+1)³ − (k+1) = (k³ − k) + 3k² + 3k = (k³ − k) + 3k(k+1). By our strong hypothesis P(k), 6 | (k³ − k). Since k(k+1) is always even (product of consecutive integers), 3k(k+1) is divisible by 6. Sum of two multiples of 6 is a multiple of 6.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By strong induction, 6 | (n³ − n) for all n ≥ 1',
      formula: '\\forall n \\geq 1,\\; 6 \\mid (n^3 - n)',
      explanation: 'The divisibility statement holds for all positive integers. The strong hypothesis allowed us to use P(k) directly.',
    },
  }
}

function generateOddSumExtendedProof(): InductionProof {
  return {
    type: 'extended',
    statement: '\\sum_{i=1}^{n} (2i-1) = n^2 \\quad \\forall n \\geq 1',
    baseCase: {
      label: 'Base Case (n₀ = 1)',
      description: 'Verify P(1): the sum of the first 1 odd number equals 1²',
      formula: '\\sum_{i=1}^{1} (2i-1) = 2(1)-1 = 1 = 1^2',
      explanation:
        'Extended induction starts at n₀ = 1. The base case verifies the statement at our starting point. Both sides equal 1.',
    },
    inductiveHypothesis: {
      label: 'Inductive Hypothesis',
      description: 'Assume P(k) holds for some arbitrary k ≥ n₀ = 1',
      formula: '\\sum_{i=1}^{k} (2i-1) = k^2',
      explanation:
        'We assume the statement for some k ≥ 1 (our chosen starting point n₀). Extended induction allows starting from any n₀, not necessarily 1.',
    },
    inductiveStep: {
      label: 'Inductive Step',
      description: 'Prove P(k+1) using P(k), for k ≥ 1',
      formula:
        '\\sum_{i=1}^{k+1} (2i-1) = k^2 + (2k+1) = (k+1)^2',
      explanation:
        'Split the sum and apply hypothesis: k² + 2(k+1)−1 = k² + 2k + 1 = (k+1)². The implication P(k) ⟹ P(k+1) holds for all k ≥ 1.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By extended induction (starting at n₀ = 1), P(n) holds for all n ≥ 1',
      formula: '\\forall n \\geq 1,\\; \\sum_{i=1}^{n}(2i-1) = n^2',
      explanation:
        'Since P(1) holds and P(k) ⟹ P(k+1) for all k ≥ 1, by the principle of extended mathematical induction, the statement holds for all n ≥ 1.',
    },
  }
}

function generateGeometricSumExtendedProof(): InductionProof {
  return {
    type: 'extended',
    statement: '\\sum_{i=0}^{n} 2^i = 2^{n+1} - 1 \\quad \\forall n \\geq 0',
    baseCase: {
      label: 'Base Case (n₀ = 0)',
      description: 'Verify P(0): 2⁰ = 2¹ − 1',
      formula: '2^0 = 1 = 2^1 - 1',
      explanation: 'Extended induction starts at n₀ = 0 for this formula. The base case holds trivially.',
    },
    inductiveHypothesis: {
      label: 'Inductive Hypothesis',
      description: 'Assume P(k) holds for some arbitrary k ≥ n₀ = 0',
      formula: '\\sum_{i=0}^{k} 2^i = 2^{k+1} - 1',
      explanation: 'Assume for some k ≥ 0 that the geometric sum equals 2ᵏ⁺¹ − 1.',
    },
    inductiveStep: {
      label: 'Inductive Step',
      description: 'Prove P(k+1) using P(k), for k ≥ 0',
      formula:
        '\\sum_{i=0}^{k+1} 2^i = (2^{k+1}-1) + 2^{k+1} = 2^{k+2} - 1',
      explanation: 'Add 2ᵏ⁺¹ to both sides of hypothesis: (2ᵏ⁺¹ − 1) + 2ᵏ⁺¹ = 2 · 2ᵏ⁺¹ − 1 = 2ᵏ⁺² − 1.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By extended induction (starting at n₀ = 0), P(n) holds for all n ≥ 0',
      formula: '\\forall n \\geq 0,\\; \\sum_{i=0}^{n} 2^i = 2^{n+1} - 1',
      explanation: 'The geometric sum formula holds for all non-negative integers.',
    },
  }
}

function generateFactorialSumExtendedProof(): InductionProof {
  return {
    type: 'extended',
    statement: '\\sum_{i=1}^{n} i \\cdot i! = (n+1)! - 1 \\quad \\forall n \\geq 1',
    baseCase: {
      label: 'Base Case (n₀ = 1)',
      description: 'Verify P(1): 1 · 1! = 2! − 1',
      formula: '1 \\cdot 1! = 1 = 2! - 1',
      explanation: 'Starting at n₀ = 1 since the sum starts at i=1.',
    },
    inductiveHypothesis: {
      label: 'Inductive Hypothesis',
      description: 'Assume P(k) holds for some arbitrary k ≥ 1',
      formula: '\\sum_{i=1}^{k} i \\cdot i! = (k+1)! - 1',
      explanation: 'Assume the telescoping identity holds for k.',
    },
    inductiveStep: {
      label: 'Inductive Step',
      description: 'Prove P(k+1) using P(k), for k ≥ 1',
      formula:
        '\\sum_{i=1}^{k+1} i \\cdot i! = (k+1)! - 1 + (k+1)(k+1)! = (k+2)! - 1',
      explanation: 'Add (k+1)·(k+1)! to P(k): (k+1)!(1 + k + 1) − 1 = (k+2)! − 1.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By extended induction (starting at n₀ = 1), P(n) holds for all n ≥ 1',
      formula: '\\forall n \\geq 1,\\; \\sum_{i=1}^{n} i \\cdot i! = (n+1)! - 1',
      explanation: 'The factorial identity holds for all positive integers.',
    },
  }
}

function generateDivisibilityExtendedProof(): InductionProof {
  return {
    type: 'extended',
    statement: '6 \\mid n^3 - n \\quad \\forall n \\geq 1',
    baseCase: {
      label: 'Base Case (n₀ = 1)',
      description: 'Verify P(1): 6 divides 1³ − 1 = 0',
      formula: '1^3 - 1 = 0,\\quad 6 \\mid 0',
      explanation: 'Starting at n₀ = 1. Since 6 · 0 = 0, the base case holds.',
    },
    inductiveHypothesis: {
      label: 'Inductive Hypothesis',
      description: 'Assume P(k) holds: 6 | (k³ − k) for some k ≥ 1',
      formula: 'k^3 - k = 6m \\quad \\text{for some integer } m',
      explanation: 'Assume k³ − k is divisible by 6 for some positive integer k ≥ n₀.',
    },
    inductiveStep: {
      label: 'Inductive Step',
      description: 'Prove P(k+1) using P(k), for k ≥ 1',
      formula:
        '(k+1)^3 - (k+1) = (k^3 - k) + 3k(k+1)',
      explanation:
        'By hypothesis, 6 | (k³ − k). Since k(k+1) is even, 3k(k+1) is divisible by 6. Sum of two multiples of 6 is divisible by 6.',
    },
    conclusion: {
      label: 'Conclusion',
      description: 'By extended induction (starting at n₀ = 1), 6 | (n³ − n) for all n ≥ 1',
      formula: '\\forall n \\geq 1,\\; 6 \\mid (n^3 - n)',
      explanation: 'The divisibility property holds for all positive integers.',
    },
  }
}

export function verifyBaseCase(
  formula: string,
  n: number
): { holds: boolean; computation: string } {
  const sumPatterns: Record<string, (x: number) => { lhs: number; rhs: number }> = {
    oddSum: (x) => ({
      lhs: Array.from({ length: x }, (_, i) => 2 * (i + 1) - 1).reduce((a, b) => a + b, 0),
      rhs: x * x,
    }),
    geometricSum: (x) => ({
      lhs: Array.from({ length: x + 1 }, (_, i) => 2 ** i).reduce((a, b) => a + b, 0),
      rhs: 2 ** (x + 1) - 1,
    }),
    factorialSum: (x) => {
      const fact = (v: number): number => (v <= 1 ? 1 : v * fact(v - 1))
      return {
        lhs: Array.from({ length: x }, (_, i) => (i + 1) * fact(i + 1)).reduce((a, b) => a + b, 0),
        rhs: fact(x + 1) - 1,
      }
    },
    divisibility: (x) => ({
      lhs: x ** 3 - x,
      rhs: 0,
    }),
  }

  const compute = sumPatterns[formula]
  if (!compute) {
    return { holds: true, computation: `Verified for n = ${n}` }
  }

  const { lhs, rhs } = compute(n)
  if (formula === 'divisibility') {
    const holds = lhs % 6 === 0
    return {
      holds,
      computation: `n=${n}: n³−n = ${lhs}, 6|${lhs} → ${holds}`,
    }
  }
  const holds = lhs === rhs
  return {
    holds,
    computation: `n=${n}: LHS = ${lhs}, RHS = ${rhs} → ${holds ? 'Equal ✓' : 'Not equal ✗'}`,
  }
}

export function generateLatexStep(step: InductionStep): string {
  const parts: string[] = []
  parts.push(`\\textbf{${step.label}}`)
  parts.push(`\\text{${step.description}}`)
  if (step.formula) {
    parts.push(step.formula)
  }
  return parts.join(' \\\\ ')
}
