import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const inclusionExclusionTheory: TheoryTopic[] = [
  {
    id: 'why-naive-fails',
    title: 'Why Naive Counting Fails',
    simple:
      'Counting two groups separately and adding them double-counts the overlap. Inclusion-Exclusion fixes this by subtracting the intersection.',
    analogy:
      'In a room of 30 people: 18 play chess, 15 play Go. If you say 33 people play games, you are wrong — some play both. Inclusion-exclusion tells you to subtract the overlap so nobody is counted twice.',
    detail: (
      <div className="space-y-2">
        <p>
          The <strong>addition principle</strong> works when sets are disjoint:{' '}
          <KaTeXRenderer math="|A \cup B| = |A| + |B|" /> when <KaTeXRenderer math="A \cap B = \emptyset" />.
          But when sets overlap, this overcounts.
        </p>
        <p>
          Consider: <KaTeXRenderer math="|A| = 20" />, <KaTeXRenderer math="|B| = 15" />,{' '}
          <KaTeXRenderer math="|A \cap B| = 5" />. Naive addition gives 35. But the 5 elements in the
          intersection are counted twice. The correct answer is{' '}
          <KaTeXRenderer math="20 + 15 - 5 = 30" />.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="|A \cup B| = |A| + |B| - |A \cap B|" display />
      </div>
    ),
    insight:
      'Inclusion-exclusion is the formal version of "don\'t double-count." It generalizes to any number of sets, alternating between adding and subtracting intersections of increasing size.',
  },
  {
    id: 'two-set',
    title: 'Two-Set Inclusion-Exclusion',
    simple:
      'For two sets A and B, the union is the sum of their sizes minus their intersection. This is the simplest version and the foundation for everything that follows.',
    analogy:
      'Two overlapping circles on a whiteboard. The area of the union is both circles minus the overlap. You can see it immediately: total = circle1 + circle2 − overlap.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Theorem:</strong> For any finite sets A and B:
        </p>
        <p>
          <KaTeXRenderer math="|A \cup B| = |A| + |B| - |A \cap B|" display />
        </p>
        <p>
          <strong>Proof:</strong> Partition A ∪ B into three disjoint regions: A − B, B − A, and
          A ∩ B. Then |A| = |A − B| + |A ∩ B| and |B| = |B − A| + |A ∩ B|. So |A| + |B| =
          |A − B| + |B − A| + 2|A ∩ B| = |A ∪ B| + |A ∩ B|. Rearranging gives the formula.
        </p>
        <p>
          <strong>Example:</strong> In a class of 50 students: 30 take math, 25 take physics, 10 take
          both. Students taking at least one = 30 + 25 − 10 = 45.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="|A \cup B| = |A| + |B| - |A \cap B|" display />
        <p className="text-xs text-muted-foreground mt-1">Equivalently: |A ∩ B| = |A| + |B| − |A ∪ B|</p>
      </div>
    ),
    insight:
      'The two-set formula is the only version most people need. The three-set and n-set versions follow the same alternating pattern.',
  },
  {
    id: 'three-set',
    title: 'Three-Set Inclusion-Exclusion',
    simple:
      'For three sets: add singles, subtract pairs, add the triple intersection. The signs alternate: +, −, +.',
    analogy:
      'Three overlapping circles: add all three areas, subtract the three pairwise overlaps (each counted twice), then add back the center (subtracted three times, over-corrected).',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Theorem:</strong> For finite sets A, B, C:
        </p>
        <p>
          <KaTeXRenderer math="|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|" display />
        </p>
        <p>
          <strong>Example — Divisibility:</strong> How many integers from 1 to 100 are divisible by 3
          or 5?
        </p>
        <p>
          <KaTeXRenderer math="|A_3| = \lfloor 100/3 \rfloor = 33" />,{' '}
          <KaTeXRenderer math="|A_5| = \lfloor 100/5 \rfloor = 20" />,{' '}
          <KaTeXRenderer math="|A_{15}| = \lfloor 100/15 \rfloor = 6" />.
        </p>
        <p>
          <KaTeXRenderer math="|A_3 \cup A_5| = 33 + 20 - 6 = 47" />
        </p>
        <p>
          This is a direct application of two-set inclusion-exclusion with divisibility sets.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\sum |S_i| - \sum |S_i \cap S_j| + \sum |S_i \cap S_j \cap S_k|" display />
        <p className="text-xs text-muted-foreground mt-1">Alternating sum: add singles, subtract pairs, add triples</p>
      </div>
    ),
    insight:
      'The sign of each term is (−1)^{|S|−1}. Each intersection of k sets is added if k is odd and subtracted if k is even.',
  },
  {
    id: 'proof-by-induction',
    title: 'Proof by Induction',
    simple:
      'The general inclusion-exclusion formula for n sets can be proved by induction on n. The base case is the two-set formula; the inductive step decomposes the union and applies the hypothesis.',
    analogy:
      'Building a bridge: each new span (set) connects to the existing structure. You prove that each span is correctly counted by applying the same rule that worked for all previous spans.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>General formula:</strong> For finite sets{' '}
          <KaTeXRenderer math="A_1, A_2, \ldots, A_n" />:
        </p>
        <p>
          <KaTeXRenderer
            math="\left|\bigcup_{i=1}^{n} A_i\right| = \sum_{k=1}^{n} (-1)^{k+1} \sum_{1 \leq i_1 < \cdots < i_k \leq n} |A_{i_1} \cap \cdots \cap A_{i_k}|"
            display
          />
        </p>
        <p>
          <strong>Base case (n=2):</strong> The two-set formula holds by the partition argument.
        </p>
        <p>
          <strong>Inductive step:</strong> Write{' '}
          <KaTeXRenderer math="|\bigcup_{i=1}^{k+1} A_i| = |\bigcup_{i=1}^{k} A_i| + |A_{k+1}| - |(\bigcup_{i=1}^{k} A_i) \cap A_{k+1}|" />.
          By distributivity, the last term equals{' '}
          <KaTeXRenderer math="|\bigcup_{i=1}^{k} (A_i \cap A_{k+1})|" />. Apply the inductive hypothesis
          to both unions. Combine terms to recover the alternating sum for k+1 sets.
        </p>
      </div>
    ),
    insight:
      'The proof by induction reveals the recursive structure: to handle n+1 sets, decompose into n sets plus one new set, then apply the same formula to the intersection.',
  },
  {
    id: 'counting-divisibility',
    title: 'Counting with Divisibility',
    simple:
      'To count integers in [1, n] divisible by any of d₁, d₂, …, use inclusion-exclusion on the sets of multiples. Each term is ⌊n / lcm(subset)⌋.',
    analogy:
      'Fishing with overlapping nets: net A catches fish divisible by 3, net B catches fish divisible by 5. Fish caught by both nets are in the overlap. Inclusion-exclusion removes the double-counting.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Classic problem:</strong> Count integers from 1 to 100 divisible by 3 or 5 (the basis
          for Project Euler Problem 1).
        </p>
        <p>
          Let <KaTeXRenderer math="A_3 = \{n : 3 \mid n\}" /> and{' '}
          <KaTeXRenderer math="A_5 = \{n : 5 \mid n\}" />.
        </p>
        <p>
          <KaTeXRenderer math="|A_3 \cap A_5| = |A_{15}| = \lfloor 100/15 \rfloor = 6" />
        </p>
        <p>
          <KaTeXRenderer math="|A_3 \cup A_5| = 33 + 20 - 6 = 47" />
        </p>
        <p>
          <strong>For three divisors (3, 5, 7):</strong>
        </p>
        <p>
          <KaTeXRenderer math="|A_3| + |A_5| + |A_7| - |A_{15}| - |A_{21}| - |A_{35}| + |A_{105}| = 33 + 20 + 14 - 6 - 4 - 2 + 0 = 55" />
        </p>
        <p>
          The pattern generalizes: for m divisors, iterate over all 2ᵐ − 1 non-empty subsets.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\text{Count} = \sum_{\emptyset \neq S \subseteq D} (-1)^{|S|+1} \left\lfloor \frac{n}{\text{lcm}(S)} \right\rfloor" display />
      </div>
    ),
    insight:
      'This is why inclusion-exclusion is computationally useful: with m divisors, you do 2ᵐ − 1 floor divisions. Feasible for small m, exponential blowup for large m.',
  },
  {
    id: 'derangements',
    title: 'Derangements (The Hat-Check Problem)',
    simple:
      'A derangement is a permutation where no element appears in its original position. n items, all in the wrong place. Counted by the subfactorial !n.',
    analogy:
      'A coat check gives you back a random coat. A derangement is when nobody gets their own coat back. For n = 4 coats, there are 9 derangements out of 24 possible permutations — about 37.5% chance.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>The hat-check problem:</strong> n people check their hats. What is the probability
          nobody gets their own hat back?
        </p>
        <p>
          <KaTeXRenderer math="D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}" display />
        </p>
        <p>
          For large n, <KaTeXRenderer math="D_n \approx n!/e" />, so the probability approaches{' '}
          <KaTeXRenderer math="1/e \approx 0.3679" />. About 36.8% of all permutations are derangements.
        </p>
        <p>
          <strong>Recurrence:</strong> <KaTeXRenderer math="D_n = (n-1)(D_{n-1} + D_{n-2})" /> with{' '}
          <KaTeXRenderer math="D_0 = 1" />, <KaTeXRenderer math="D_1 = 0" />.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="!n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}" display />
        <KaTeXRenderer math="D_n = (n-1)(D_{n-1} + D_{n-2})" display />
      </div>
    ),
    insight:
      'The derangement formula is itself proved by inclusion-exclusion! Start with all n! permutations, subtract those with at least one fixed point, add back those with at least two, etc.',
  },
  {
    id: 'probability-apps',
    title: 'Applications in Probability',
    simple:
      'Inclusion-exclusion is the bridge between combinatorics and probability. The probability of the union of events equals the alternating sum of intersection probabilities.',
    analogy:
      'A weather forecast says: 40% chance of rain, 30% chance of snow, 10% chance of both. Chance of any precipitation = 40% + 30% − 10% = 60%. Inclusion-exclusion in action.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Bonferroni inequalities:</strong> Truncating the inclusion-exclusion sum gives bounds.
          The partial sum through k terms alternately over- and under-estimates the true value.
        </p>
        <p>
          <KaTeXRenderer math="|\bigcup A_i| \leq \sum |A_i|" display />
        </p>
        <p>
          <KaTeXRenderer math="|\bigcup A_i| \geq \sum |A_i| - \sum_{i < j} |A_i \cap A_j|" display />
        </p>
        <p>
          These bounds are useful when computing all intersection terms is infeasible (e.g., with many
          sets).
        </p>
        <p>
          <strong>Probability version:</strong>{' '}
          <KaTeXRenderer math="P\left(\bigcup_{i=1}^n A_i\right) = \sum_{k=1}^n (-1)^{k+1} \sum_{|S|=k} P\left(\bigcap_{i \in S} A_i\right)" />
        </p>
      </div>
    ),
    insight:
      'The principle of inclusion-exclusion is equivalent to the Möbius function on the Boolean lattice — connecting combinatorics to abstract algebra.',
  },
  {
    id: 'mobius-inversion',
    title: "Connection to Möbius Inversion",
    simple:
      'Inclusion-exclusion is a special case of Möbius inversion on the lattice of subsets. This generalization applies to any partially ordered set, not just the Boolean lattice.',
    analogy:
      'Inclusion-exclusion is a key that opens one door. Möbius inversion is a master key that opens doors on any poset — subsets, divisors, partitions, and more.',
    detail: (
      <div className="space-y-2">
        <p>
          On the <strong>Boolean lattice</strong> (the set of all subsets ordered by inclusion), the
          Möbius function is{' '}
          <KaTeXRenderer math="\mu(S, T) = (-1)^{|T \setminus S|}" />. Inclusion-exclusion is the
          Möbius inversion formula specialized to this lattice.
        </p>
        <p>
          <strong>Divisibility lattice:</strong> Möbius inversion on the divisor lattice of n gives
          the classic identity:{' '}
          <KaTeXRenderer math="g(n) = \sum_{d \mid n} f(d) \;\Longleftrightarrow\; f(n) = \sum_{d \mid n} \mu(d) \, g(n/d)" />.
        </p>
        <p>
          This connects inclusion-exclusion to number theory (the Möbius function{' '}
          <KaTeXRenderer math="\mu(n)" />, the Riemann zeta function, and the prime number theorem).
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="g(n) = \sum_{d \mid n} f(d) \;\Longleftrightarrow\; f(n) = \sum_{d \mid n} \mu(n/d) \, g(d)" display />
        <p className="text-xs text-muted-foreground mt-1">Möbius inversion on the divisor lattice</p>
      </div>
    ),
    insight:
      'Möbius inversion unifies inclusion-exclusion, the Chinese remainder theorem, and the Möbius function into a single algebraic framework. It is the "deeper truth" behind inclusion-exclusion.',
  },
]
