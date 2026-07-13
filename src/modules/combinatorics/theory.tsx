import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const combinatoricsTheory: TheoryTopic[] = [
  {
    id: 'what-is-combinatorics',
    title: 'What is Combinatorics?',
    simple:
      'Combinatorics is the math of counting: how many ways can we arrange, select, or distribute objects? It answers "how many?" without listing every possibility.',
    analogy:
      'Imagine a chest of drawers with labeled compartments. Combinatorics tells you how many ways you can organize your socks, how many outfits you can pick, and how many ways you can lock a combination — without physically trying each one.',
    detail: (
      <div className="space-y-2">
        <p>
          Blaise Pascal formalized many combinatorial ideas in his 1654{' '}
          <em>Traité du triangle arithmétique</em>, studying binomial coefficients and what we now call
          Pascal's Triangle. Gottfried Wilhelm Leibniz independently developed foundational ideas in the
          same era, coining the term "permutation" and exploring arrangements.
        </p>
        <p>
          Much later, Srinivasa Ramanujan deepened combinatorics through his work on{' '}
          <strong>partition functions</strong> — counting the ways an integer can be expressed as a sum of
          positive integers. His asymptotic formulas for partitions remain celebrated results in analytic
          number theory.
        </p>
        <p>
          Today combinatorics underpins computer science (algorithm analysis), cryptography, statistics
          (sampling), and physics (statistical mechanics).
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p>
          Key quantities:{' '}
          <KaTeXRenderer math="n!" /> (factorial),{' '}
          <KaTeXRenderer math="P(n,r)" /> (permutations),{' '}
          <KaTeXRenderer math="C(n,r)" /> or{' '}
          <KaTeXRenderer math="\binom{n}{r}" /> (combinations)
        </p>
      </div>
    ),
    insight:
      'Combinatorics grew from gambling — Pascal and Fermat exchanged letters about dice problems in 1654, founding probability theory on a combinatorial backbone.',
  },
  {
    id: 'rule-of-product',
    title: 'Rule of Product (Multiplication Principle)',
    simple:
      'If task A can be done in m ways and task B in n ways, and they are done in sequence, there are m × n total ways to do both.',
    analogy:
      'You have 3 shirts and 4 pants. Each shirt can pair with each pant. Total outfits = 3 × 4 = 12.',
    detail: (
      <div className="space-y-2">
        <p>
          The rule of product extends to any number of sequential choices. If there are{' '}
          <KaTeXRenderer math="k" /> stages with{' '}
          <KaTeXRenderer math="n_1, n_2, \ldots, n_k" /> options each, total combinations are{' '}
          <KaTeXRenderer math="n_1 \times n_2 \times \cdots \times n_k" />.
        </p>
        <p>
          <strong>Real-life application — License plates:</strong> A state issues plates with 3 letters
          followed by 4 digits. Number of possible plates:{' '}
          <KaTeXRenderer math="26^3 \times 10^4 = 175{,}760{,}000" />.
        </p>
        <p>
          <strong>Real-life application — Passwords:</strong> A password with 8 characters, each chosen
          from 62 possibilities (26 upper + 26 lower + 10 digits) gives{' '}
          <KaTeXRenderer math="62^8 \approx 2.18 \times 10^{14}" /> combinations — illustrating why
          longer passwords are exponentially harder to crack.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\text{Total ways} = n_1 \times n_2 \times \cdots \times n_k" display />
      </div>
    ),
    insight:
      'The product rule is the engine behind exponentiation: choosing from n options k independent times gives n^k total outcomes.',
  },
  {
    id: 'rule-of-sum',
    title: 'Rule of Sum (Addition Principle)',
    simple:
      'If task A can be done in m ways and task B in n ways, and they are mutually exclusive (you do one OR the other), total ways = m + n.',
    analogy:
      'A restaurant offers 5 pasta dishes and 3 grilled dishes. You pick one dish. Total choices = 5 + 3 = 8.',
    detail: (
      <div className="space-y-2">
        <p>
          The sum rule applies when choices partition into disjoint groups. If group A has{' '}
          <KaTeXRenderer math="m" /> elements and group B has{' '}
          <KaTeXRenderer math="n" /> elements with no overlap, the union has{' '}
          <KaTeXRenderer math="m + n" /> elements.
        </p>
        <p>
          <strong>Real-life application — Course selection:</strong> A student can choose from 4 math
          electives or 3 science electives (but not both categories). Total options:{' '}
          <KaTeXRenderer math="4 + 3 = 7" />.
        </p>
        <p>
          Combined with the product rule, the sum rule handles complex counting: count within each
          disjoint case separately, then add the totals.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="|A \cup B| = |A| + |B| \quad \text{(when } A \cap B = \emptyset\text{)}" display />
      </div>
    ),
    insight:
      'When cases overlap, use inclusion-exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|. The sum rule is the special case where the intersection is empty.',
  },
  {
    id: 'permutations',
    title: 'Permutations P(n, r)',
    simple:
      'A permutation is an ordered arrangement. P(n, r) counts the number of ways to arrange r items chosen from n, where order matters.',
    analogy:
      'Three runners compete in a race. The podium (1st, 2nd, 3rd) can be filled in P(3,3) = 3! = 6 ways. If 5 runners race and we care about the top 3, it\'s P(5,3) = 60 ways.',
    detail: (
      <div className="space-y-2">
        <p>
          When we select r items from n and <strong>order matters</strong>, we use permutations. The
          first position has n choices, the second has n − 1, and so on for r positions.
        </p>
        <p>
          <strong>Real-life application — Tournament rankings:</strong> In a chess tournament with 10
          players, the top 3 finishers can be arranged in{' '}
          <KaTeXRenderer math="P(10, 3) = 10 \times 9 \times 8 = 720" /> ways.
        </p>
        <p>
          <strong>Real-life application — Word scrambles:</strong> How many distinct arrangements of the
          letters in "CAT"? <KaTeXRenderer math="3! = 6" />: CAT, CTA, ACT, ATC, TCA, TAC.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer
          math="P(n, r) = \frac{n!}{(n - r)!}"
          display
        />
        <p className="text-xs text-muted-foreground mt-1">
          Also written as <KaTeXRenderer math="^nP_r" /> or <KaTeXRenderer math="A(n,r)" /> in some
          texts.
        </p>
      </div>
    ),
    insight:
      'Permutation count drops fast: P(52, 5) = 311,875,200 — the number of possible 5-card poker hands dealt in order.',
  },
  {
    id: 'combinations',
    title: 'Combinations C(n, r)',
    simple:
      'A combination is an unordered selection. C(n, r) counts how many ways to choose r items from n, where order does NOT matter.',
    analogy:
      'You reach into a bag of 10 marbles and pull out 3. You don\'t care which hand they came from — just which 3 you have. The count is C(10, 3) = 120.',
    detail: (
      <div className="space-y-2">
        <p>
          Combinations remove ordering from permutations. Since each group of r items can be internally
          arranged in r! ways, we divide: <KaTeXRenderer math="C(n,r) = P(n,r) / r!" />.
        </p>
        <p>
          <strong>Real-life application — Committee selection:</strong> A club of 20 members needs a
          3-person committee. Number of possible committees:{' '}
          <KaTeXRenderer math="\binom{20}{3} = 1{,}140" />.
        </p>
        <p>
          <strong>Real-life application — Lottery odds:</strong> In a 6/49 lottery, the chance of
          picking the winning combination is{' '}
          <KaTeXRenderer math="\binom{49}{6} = 13{,}983{,}816" /> — about 1 in 14 million.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer
          math="C(n, r) = \binom{n}{r} = \frac{n!}{r!(n - r)!}"
          display
        />
      </div>
    ),
    insight:
      'Combinations are symmetric: C(n, r) = C(n, n − r). Choosing 3 to include is the same as choosing 7 to exclude.',
  },
  {
    id: 'multiset-permutations',
    title: 'Multiset Permutations',
    simple:
      'When a collection contains repeated identical items, the number of distinct permutations is reduced. Divide n! by the factorial of each group\'s count.',
    analogy:
      'The word MISSISSIPPI has 11 letters, but many repeat. Swapping two I\'s doesn\'t produce a new word. The formula accounts for all such "invisible" swaps.',
    detail: (
      <div className="space-y-2">
        <p>
          The classic problem: How many distinct anagrams of MISSISSIPPI are there? The word has 11
          letters with counts M=1, I=4, S=4, P=2.
        </p>
        <p>
          <KaTeXRenderer
            math="\frac{11!}{1! \cdot 4! \cdot 4! \cdot 2!} = \frac{39{,}916{,}800}{1 \cdot 24 \cdot 24 \cdot 2} = 34{,}650"
            display
          />
        </p>
        <p>
          <strong>Real-life application — Anagram generation:</strong> Software that generates
          scrambled words for puzzles must count distinct rearrangements to verify completeness.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer
          math="\frac{n!}{n_1! \cdot n_2! \cdot \cdots \cdot n_k!}"
          display
        />
        <p className="text-xs text-muted-foreground mt-1">
          where <KaTeXRenderer math="n_1 + n_2 + \cdots + n_k = n" /> and each{' '}
          <KaTeXRenderer math="n_i" /> is the count of identical items in group i.
        </p>
      </div>
    ),
    insight:
      'This is why "banana" has fewer anagrams than "abcde" — repeated letters create indistinguishable swaps.',
  },
  {
    id: 'combination-with-rep',
    title: 'Combinations with Repetition (Stars and Bars)',
    simple:
      'If you can pick the same item more than once (with replacement), the count is C(n + r − 1, r). Visualized as distributing r identical stars into n bins using n − 1 bars.',
    analogy:
      'You have 3 flavors of ice cream and want a bowl with 2 scoops. You can repeat flavors (2 chocolate is fine). Stars-and-bars: ★★|| = 2 chocolate, 0 vanilla, 0 strawberry. Count = C(4,2) = 6.',
    detail: (
      <div className="space-y-2">
        <p>
          The <strong>stars and bars</strong> method converts the problem into arranging r stars (★)
          and n − 1 bars (|) in a row. Each arrangement corresponds to a unique distribution.
        </p>
        <p>
          <strong>Real-life application — Distributing resources:</strong> A manager has 10 identical
          gifts to distribute to 4 employees. Each employee can receive any number (including 0).
          Number of ways:{' '}
          <KaTeXRenderer math="\binom{10 + 4 - 1}{4 - 1} = \binom{13}{3} = 286" />.
        </p>
        <p>
          Also used in: computing polynomial terms in{' '}
          <KaTeXRenderer math="(x_1 + x_2 + \cdots + x_n)^r" />, and counting lattice paths.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer
          math="\binom{n + r - 1}{r} = \binom{n + r - 1}{n - 1}"
          display
        />
        <p className="text-xs text-muted-foreground mt-1">
          "n types, r selections with replacement, order doesn't matter"
        </p>
      </div>
    ),
    insight:
      'Stars and bars is a bijection: it converts a counting problem into a rearrangement problem — one of the most powerful techniques in combinatorics.',
  },
  {
    id: 'binomial-theorem',
    title: 'Binomial Theorem',
    simple:
      'The binomial theorem expands (a + b)ⁿ as a sum of terms involving binomial coefficients. Each coefficient tells you how many ways to pick k copies of a from n factors.',
    analogy:
      'When you expand (a + b)³, you pick a or b from each of the 3 parentheses. Getting a²b means picking a twice and b once — there are C(3,1) = 3 ways to do that.',
    detail: (
      <div className="space-y-2">
        <p>
          The binomial theorem connects algebra to combinatorics. The coefficient of{' '}
          <KaTeXRenderer math="a^{n-k} b^{k}" /> in the expansion is exactly{' '}
          <KaTeXRenderer math="\binom{n}{k}" />.
        </p>
        <p>
          <KaTeXRenderer
            math="(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k"
            display
          />
        </p>
        <p>
          <strong>Real-life application — Probability distributions:</strong> The binomial distribution
          models k successes in n independent trials, with probability{' '}
          <KaTeXRenderer math="P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}" />. Used in quality control,
          clinical trials, and A/B testing.
        </p>
        <p>
          Terence Tao, Fields Medalist, has noted that combinatorial identities like the binomial
          theorem are gateways to deeper analytic number theory — connecting discrete sums to continuous
          functions through generating functions.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer
          math="(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k"
          display
        />
      </div>
    ),
    insight:
      'Setting a = b = 1 gives 2ⁿ = Σ C(n,k) — the sum of all binomial coefficients equals 2ⁿ, matching the count of all subsets.',
  },
  {
    id: 'pascal-triangle',
    title: "Pascal's Triangle",
    simple:
      "Pascal's Triangle is a triangular array where each number is the sum of the two numbers directly above it. Row n contains the binomial coefficients C(n, 0) through C(n, n).",
    analogy:
      'Imagine a pyramid of numbers. You start with 1 at the top. Each brick below is the sum of the two bricks leaning on it from above. The edges are always 1.',
    detail: (
      <div className="space-y-2">
        <p>
          Although named after Pascal, this triangle was known centuries earlier in China (Yang Hui's
          Triangle, 1303), India (Pingala, ~200 BC), and the Islamic world (al-Karajī, ~1000 AD).
        </p>
        <p>
          Each row is a power of 2 (summing all entries), and each diagonal holds specific sequences:
          natural numbers, triangular numbers, tetrahedral numbers, and more.
        </p>
        <p>
          <strong>Real-life application — Number patterns:</strong> The triangle encodes Fibonacci
          numbers along shallow diagonals, powers of 2 as row sums, and hockey-stick identities.
        </p>
        <p>
          <strong>Real-life application — Sierpinski Triangle:</strong> If you color odd entries black
          and even entries white, the triangle approximates the Sierpinski fractal — a striking
          connection between arithmetic and fractal geometry.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}" display />
        <p className="text-xs text-muted-foreground mt-1">
          Each entry is the sum of the two entries above it — the recurrence that builds the triangle.
        </p>
      </div>
    ),
    insight:
      "Pascal's Triangle is a combinatorial Swiss Army knife — it encodes binomial coefficients, Fibonacci numbers, Catalan numbers, and Sierpinski's fractal all in one structure.",
  },
]
