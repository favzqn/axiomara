import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const recurrenceTheory: TheoryTopic[] = [
  {
    id: 'what-is-recurrence',
    title: 'What is a Recurrence Relation?',
    simple:
      'A recurrence relation defines each term of a sequence using previous terms. It is the mathematical equivalent of a loop: to compute the next value, look at what came before.',
    analogy:
      'A family tree: your age is defined by your parents\' ages (roughly). But to know your parents\' ages, you look at THEIR parents. The recurrence "unwinds" backward until you hit the base case — the earliest ancestor.',
    detail: (
      <div className="space-y-2">
        <p>
          A <strong>recurrence relation</strong> (or difference equation) is an equation that relates
          terms of a sequence to earlier terms. The initial values (base cases) anchor the sequence,
          and the recurrence rule generates all subsequent terms.
        </p>
        <p>
          <strong>Example — Fibonacci:</strong> <KaTeXRenderer math="F_n = F_{n-1} + F_{n-2}" />,{' '}
          <KaTeXRenderer math="F_0 = 0" />, <KaTeXRenderer math="F_1 = 1" />. Each term is the sum
          of the previous two.
        </p>
        <p>
          <strong>Example — Factorial:</strong> <KaTeXRenderer math="n! = n \cdot (n-1)!" />,{' '}
          <KaTeXRenderer math="0! = 1" />. This recurrence defines the factorial function.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="a_n = f(a_{n-1}, a_{n-2}, \ldots, a_{n-k})" display />
        <p className="text-xs text-muted-foreground mt-1">
          A recurrence of order k depends on the previous k terms.
        </p>
      </div>
    ),
    insight:
      'Every recursive program defines a recurrence. Every recurrence can be analyzed as a recursive program. They are two sides of the same coin.',
  },
  {
    id: 'linear-homogeneous',
    title: 'Linear Homogeneous Recurrences',
    simple:
      'A linear homogeneous recurrence has the form a(n) = c₁·a(n−1) + c₂·a(n−2) + … + cₖ·a(n−k), where the cᵢ are constants and there are no extra terms.',
    analogy:
      'A linear combination is like a recipe: each previous ingredient contributes proportionally. No special additives (non-homogeneous terms), just a weighted sum of past values.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Definition:</strong> A second-order linear homogeneous recurrence with constant
          coefficients is:
        </p>
        <p>
          <KaTeXRenderer math="a_n = c_1 \cdot a_{n-1} + c_2 \cdot a_{n-2}" display />
        </p>
        <p>
          "Linear" means each term appears to the first power. "Homogeneous" means there is no
          standalone term added (like + 5). "Constant coefficients" means c₁ and c₂ do not depend on
          n.
        </p>
        <p>
          <strong>Famous example — Fibonacci:</strong>{' '}
          <KaTeXRenderer math="F_n = 1 \cdot F_{n-1} + 1 \cdot F_{n-2}" /> with{' '}
          <KaTeXRenderer math="c_1 = 1, c_2 = 1" />.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="a_n - c_1 a_{n-1} - c_2 a_{n-2} = 0" display />
        <p className="text-xs text-muted-foreground mt-1">Order = number of previous terms used.</p>
      </div>
    ),
    insight:
      'Linear homogeneous recurrences are the "differential equations" of discrete math — they have a systematic theory for finding closed-form solutions.',
  },
  {
    id: 'characteristic-equation',
    title: 'Characteristic Equation Method',
    simple:
      'To solve a second-order linear recurrence, assume a(n) = rⁿ and substitute. This gives a quadratic equation (the characteristic equation). The roots determine the general solution.',
    analogy:
      'Testing exponential solutions is like trying keys on a lock. You insert rⁿ into the recurrence and see which values of r make it work. The characteristic equation is the lock — its roots are the keys.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Step 1:</strong> Assume <KaTeXRenderer math="a_n = r^n" />. Substitute into{' '}
          <KaTeXRenderer math="a_n = c_1 a_{n-1} + c_2 a_{n-2}" />:
        </p>
        <p>
          <KaTeXRenderer math="r^n = c_1 r^{n-1} + c_2 r^{n-2}" display />
        </p>
        <p>
          <strong>Step 2:</strong> Divide by <KaTeXRenderer math="r^{n-2}" />:
        </p>
        <p>
          <KaTeXRenderer math="r^2 - c_1 r - c_2 = 0" display />
        </p>
        <p>
          This is the <strong>characteristic equation</strong>. Its roots r₁, r₂ determine the general
          solution.
        </p>
        <p>
          <strong>Step 3:</strong> The general solution depends on the discriminant{' '}
          <KaTeXRenderer math="D = c_1^2 + 4c_2" />.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="r^2 - c_1 r - c_2 = 0" display />
      </div>
    ),
    insight:
      'The characteristic equation converts a recurrence (discrete, iterative) into an algebra problem (static, closed-form). This is the power of the method.',
  },
  {
    id: 'distinct-real-roots',
    title: 'Distinct Real Roots',
    simple:
      'When the characteristic equation has two distinct real roots r₁ and r₂, the general solution is a(n) = α·r₁ⁿ + β·r₂ⁿ. The constants α and β come from the initial conditions.',
    analogy:
      'Two musical frequencies r₁ and r₂ combine to form a chord. The initial conditions determine the volume (amplitude) of each frequency. Every term in the sequence is a chord of these two base tones.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Theorem:</strong> If <KaTeXRenderer math="r_1 \neq r_2" /> are the roots of the
          characteristic equation, then:
        </p>
        <p>
          <KaTeXRenderer math="a_n = \alpha \cdot r_1^n + \beta \cdot r_2^n" display />
        </p>
        <p>
          Use initial conditions <KaTeXRenderer math="a_0" /> and{' '}
          <KaTeXRenderer math="a_1" /> to solve for <KaTeXRenderer math="\alpha" /> and{' '}
          <KaTeXRenderer math="\beta" />:
        </p>
        <p>
          <KaTeXRenderer math="a_0 = \alpha + \beta" /> and{' '}
          <KaTeXRenderer math="a_1 = \alpha r_1 + \beta r_2" />
        </p>
        <p>
          <strong>Example — a(n) = 5a(n−1) − 6a(n−2)</strong>, a(0) = 1, a(1) = 4.
        </p>
        <p>
          Characteristic equation: <KaTeXRenderer math="r^2 - 5r + 6 = 0" />, roots{' '}
          <KaTeXRenderer math="r = 2, 3" />.
        </p>
        <p>
          <KaTeXRenderer math="\alpha + \beta = 1" />, <KaTeXRenderer math="2\alpha + 3\beta = 4" />{' '}
          → <KaTeXRenderer math="\alpha = -1, \beta = 2" />.
        </p>
        <p>
          <KaTeXRenderer math="a_n = -2^n + 2 \cdot 3^n" />
        </p>
      </div>
    ),
    insight:
      'The solution is a linear combination of exponentials. If |r₁| > |r₂|, the r₁ⁿ term dominates for large n — the sequence behaves like a geometric sequence.',
  },
  {
    id: 'repeated-roots',
    title: 'Repeated Roots',
    simple:
      'When the characteristic equation has a repeated root r, the general solution is a(n) = (α + βn)·rⁿ. The factor n appears because two solutions would otherwise be identical.',
    analogy:
      'A repeated root is like two tuning forks at the same frequency. To get two independent solutions, you multiply by n — which creates a new "frequency" that is linearly independent.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Theorem:</strong> If <KaTeXRenderer math="r" /> is a repeated root (discriminant = 0),
          then:
        </p>
        <p>
          <KaTeXRenderer math="a_n = (\alpha + \beta n) \cdot r^n" display />
        </p>
        <p>
          <strong>Why the extra factor of n?</strong> Because <KaTeXRenderer math="r^n" /> alone
          cannot satisfy two independent initial conditions (it only has one free parameter). The
          function <KaTeXRenderer math="n \cdot r^n" /> is a second, linearly independent solution.
        </p>
        <p>
          <strong>Proof sketch:</strong> Substitute <KaTeXRenderer math="a_n = n \cdot r^n" /> into the
          recurrence. With <KaTeXRenderer math="r^2 = c_1 r + c_2" /> and{' '}
          <KaTeXRenderer math="2r = c_1" /> (from discriminant = 0), the equation is satisfied.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="D = c_1^2 + 4c_2 = 0 \;\Longrightarrow\; a_n = (\alpha + \beta n) r^n" display />
      </div>
    ),
    insight:
      'Repeated roots in recurrences mirror repeated eigenvalues in linear algebra. The factor of n is analogous to the generalized eigenvector that fills out the Jordan basis.',
  },
  {
    id: 'tower-of-hanoi',
    title: 'Tower of Hanoi',
    simple:
      'The Tower of Hanoi puzzle has the recurrence T(n) = 2T(n−1) + 1. The solution is T(n) = 2ⁿ − 1. Moving n disks takes exponential time.',
    analogy:
      'To move a tower of n disks from peg A to peg C: first move the top n−1 disks to peg B (recursively), move the largest disk to peg C, then move the n−1 disks from B to C (recursively). Each "level" doubles the work.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>The puzzle:</strong> Three pegs, n disks of decreasing size. Move all disks from peg 1
          to peg 3, never placing a larger disk on a smaller one.
        </p>
        <p>
          <strong>Recurrence:</strong> <KaTeXRenderer math="T(n) = 2T(n-1) + 1" />,{' '}
          <KaTeXRenderer math="T(1) = 1" />.
        </p>
        <p>
          The <KaTeXRenderer math="2T(n-1)" /> accounts for moving the n−1 smaller disks twice (to
          the auxiliary peg and back). The +1 is moving the largest disk.
        </p>
        <p>
          <strong>Solution:</strong>{' '}
          <KaTeXRenderer math="T(n) = 2^n - 1" />. For 3 disks: 7 moves. For 64 disks (the legend):
          2⁶⁴ − 1 ≈ 1.8 × 10¹⁹ moves — at 1 move/second, over 584 billion years.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="T(n) = 2T(n-1) + 1 \;\Longrightarrow\; T(n) = 2^n - 1" display />
      </div>
    ),
    insight:
      'Tower of Hanoi is the "Hello World" of recurrence relations. It demonstrates the substitution method, telescoping, and the closed-form solution all in one example.',
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci Numbers',
    simple:
      'Fibonacci numbers grow exponentially: F(n) ≈ φⁿ/√5 where φ = (1+√5)/2 ≈ 1.618 (the golden ratio). They appear everywhere in nature, art, and computer science.',
    analogy:
      'A rabbit population: each pair produces a new pair every month, starting at age 2. The count follows the Fibonacci sequence. The golden ratio is the "growth rate" — the limiting ratio of consecutive terms.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Recurrence:</strong> <KaTeXRenderer math="F_n = F_{n-1} + F_{n-2}" />,{' '}
          <KaTeXRenderer math="F_0 = 0" />, <KaTeXRenderer math="F_1 = 1" />.
        </p>
        <p>
          <strong>Binet's formula (closed form):</strong>
        </p>
        <p>
          <KaTeXRenderer math="F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}" display />
        </p>
        <p>
          where <KaTeXRenderer math="\varphi = \frac{1+\sqrt{5}}{2}" /> (golden ratio) and{' '}
          <KaTeXRenderer math="\psi = \frac{1-\sqrt{5}}{2}" />.
        </p>
        <p>
          Since <KaTeXRenderer math="|\psi| < 1" />, the term <KaTeXRenderer math="\psi^n" /> vanishes
          for large n, and <KaTeXRenderer math="F_n \approx \varphi^n / \sqrt{5}" />.
        </p>
        <p>
          <strong>Applications:</strong> Fibonacci heaps (data structure), Fibonacci search (algorithm),
          phyllotaxis (leaf arrangement), Fibonacci spirals in nature.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\varphi = \frac{1 + \sqrt{5}}{2} \approx 1.618" display />
        <KaTeXRenderer math="F_n = \frac{\varphi^n - (-1/\varphi)^n}{\sqrt{5}}" display />
      </div>
    ),
    insight:
      'The golden ratio is the "most irrational" number — its continued fraction [1; 1, 1, 1, …] converges the slowest. This makes Fibonacci-based algorithms (like Fibonacci search) robust against adversarial inputs.',
  },
  {
    id: 'algorithm-analysis',
    title: 'Applications in Algorithm Analysis',
    simple:
      'Recurrence relations describe the time complexity of recursive algorithms. Merge sort: T(n) = 2T(n/2) + n → O(n log n). Binary search: T(n) = T(n/2) + 1 → O(log n).',
    analogy:
      'Analyzing a recursive function is like unrolling a snowball: each call spawns sub-calls, and the recurrence tracks the total "snow" accumulated. Solving the recurrence tells you the total size when you reach the base.',
    detail: <div className="space-y-2">
      <p>
        <strong>Merge sort:</strong> Divide n elements into two halves (2 recursive calls on n/2), then
        merge (n work).
      </p>
      <p>
        <KaTeXRenderer math="T(n) = 2T(n/2) + n, \quad T(1) = 0" display />
      </p>
      <p>
        Solution: <KaTeXRenderer math="T(n) = n \log_2 n" /> → O(n log n).
      </p>
      <p>
        <strong>Binary search:</strong> Compare with the middle element (O(1)), then search one half.
      </p>
      <p>
        <KaTeXRenderer math="T(n) = T(n/2) + 1, \quad T(1) = 0" display />
      </p>
      <p>
        Solution: <KaTeXRenderer math="T(n) = \log_2 n" /> → O(log n).
      </p>
      <p>
        <strong>Fibonacci (naive recursion):</strong>{' '}
        <KaTeXRenderer math="T(n) = T(n-1) + T(n-2) + 1" /> → O(φⁿ). This is why naive Fibonacci
        is exponential — use iteration or memoization instead.
      </p>
    </div>,
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="T(n) = aT(n/b) + f(n)" display />
        <p className="text-xs text-muted-foreground mt-1">
          The Master Theorem solves recurrences of this form in three cases.
        </p>
      </div>
    ),
    insight:
      'The Master Theorem is the "shortcut" for solving divide-and-conquer recurrences. It gives the answer directly based on comparing f(n) with n^(log_b a), without solving the characteristic equation.',
  },
]
