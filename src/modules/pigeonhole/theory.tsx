import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const pigeonholeTheory: TheoryTopic[] = [
  {
    id: 'what-is-pigeonhole',
    title: 'What is the Pigeonhole Principle?',
    simple:
      'If you have more items than containers to put them in, at least one container must hold more than one item. That is the entire principle — deceptively simple, extraordinarily powerful.',
    analogy:
      'You have 10 pigeons and 9 holes. No matter how you arrange them, at least one hole must contain 2 or more pigeons. There is no way to avoid the collision.',
    detail: (
      <div className="space-y-2">
        <p>
          The Pigeonhole Principle (also called <strong>Dirichlet's box principle</strong>) was first
          explicitly stated by Peter Gustav Lejeune Dirichlet in 1834. Despite its simplicity, it is one
          of the most useful tools in combinatorics and number theory.
        </p>
        <p>
          The principle is an <em>existence proof</em> technique: it tells you something must exist
          without telling you where to find it. You prove that a collision is unavoidable, even if you
          cannot construct the specific collision.
        </p>
        <p>
          Computer science relies heavily on this idea. Hash tables, for example, guarantee collisions
          when the number of keys exceeds the number of buckets — a direct application of pigeonhole.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="n \text{ items},\; k \text{ containers},\; n > k \;\Longrightarrow\; \exists \text{ container with } \geq 2 \text{ items}" display />
      </div>
    ),
    insight:
      'The pigeonhole principle is so intuitive that proofs using it often feel "too easy." The hard part is choosing the right pigeons and the right holes.',
  },
  {
    id: 'basic-principle',
    title: 'Basic Pigeonhole Principle',
    simple:
      'If n items are placed into k containers and n > k, then at least one container must contain ⌈n/k⌉ or more items.',
    analogy:
      'Dealing cards: if you deal 52 cards to 4 players, each gets exactly 13. But if you deal 53 cards, at least one player must have 14. The extra card forces the overflow.',
    detail: (
      <div className="space-y-2">
        <p>
          The basic form states: if <KaTeXRenderer math="n" /> items are distributed among{' '}
          <KaTeXRenderer math="k" /> containers, then at least one container has{' '}
          <KaTeXRenderer math="\geq \lceil n/k \rceil" /> items.
        </p>
        <p>
          <strong>Proof (by contradiction):</strong> Suppose every container has at most{' '}
          <KaTeXRenderer math="\lceil n/k \rceil - 1" /> items. Then the total is at most{' '}
          <KaTeXRenderer math="k \cdot (\lceil n/k \rceil - 1) < k \cdot (n/k) = n" />, which
          contradicts having <KaTeXRenderer math="n" /> items total.
        </p>
        <p>
          <strong>Example:</strong> 25 students, 12 months. <KaTeXRenderer math="\lceil 25/12 \rceil = 3" />.
          At least 3 students share a birth month.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\lceil n/k \rceil = \min\{m \in \mathbb{Z} : m \geq n/k\}" display />
        <p className="text-xs text-muted-foreground mt-1">
          The ceiling function rounds up to the nearest integer.
        </p>
      </div>
    ),
    insight:
      'The basic principle is really about the ceiling function. Whenever you see ⌈n/k⌉ in a counting argument, pigeonhole is lurking nearby.',
  },
  {
    id: 'generalized-version',
    title: 'Generalized Pigeonhole Principle',
    simple:
      'If n items are placed into k containers, then at least one container has ⌈n/k⌉ or more items. To guarantee a container with ≥ r items, you need n ≥ k(r−1) + 1 items.',
    analogy:
      'A teacher wants to guarantee at least 5 students get the same grade (A–F = 6 options). Worst case: 4 students per grade = 24. The 25th student forces 5 in some grade. So n = 6(5−1) + 1 = 25.',
    detail: (
      <div className="space-y-2">
        <p>
          The generalized form is the most powerful version. It tells you the exact threshold for
          guaranteeing a specific level of crowding.
        </p>
        <p>
          <strong>Theorem:</strong> If <KaTeXRenderer math="n \geq k(r - 1) + 1" /> objects are placed
          into <KaTeXRenderer math="k" /> boxes, then at least one box contains{' '}
          <KaTeXRenderer math="\geq r" /> objects.
        </p>
        <p>
          <strong>Equivalent contrapositive:</strong> If no box has <KaTeXRenderer math="\geq r" />{' '}
          objects, then each box has at most <KaTeXRenderer math="r - 1" />, so the total is at most{' '}
          <KaTeXRenderer math="k(r - 1)" />. So if <KaTeXRenderer math="n > k(r - 1)" />, a collision
          at level r is forced.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="n \geq k(r-1) + 1 \;\Longrightarrow\; \exists \text{ box with } \geq r \text{ items}" display />
        <KaTeXRenderer math="r = \left\lceil \frac{n}{k} \right\rceil" display />
      </div>
    ),
    insight:
      'The generalized form reduces to the basic form when r = 2. The "r" parameter lets you tune how much crowding you need to guarantee.',
  },
  {
    id: 'number-theory',
    title: 'Applications in Number Theory',
    simple:
      'Among any n+1 integers, at least two have the same remainder when divided by n. This simple observation proves surprising results about divisibility and remainders.',
    analogy:
      'Think of remainders as pigeonholes labeled 0, 1, 2, …, n−1. Every integer falls into exactly one hole. Pick n+1 integers and two must land in the same hole — same remainder, so their difference is divisible by n.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Theorem:</strong> Among any <KaTeXRenderer math="n + 1" /> integers, there exist two
          whose difference is divisible by <KaTeXRenderer math="n" />.
        </p>
        <p>
          <strong>Proof:</strong> Each integer has a remainder in{' '}
          <KaTeXRenderer math="\{0, 1, \ldots, n-1\}" /> (n possible values). By pigeonhole with n+1
          integers and n holes, two have the same remainder. Their difference is divisible by n.
        </p>
        <p>
          <strong>Application — Subset sums:</strong> Given any set of n+1 numbers from{' '}
          <KaTeXRenderer math="\{1, 2, \ldots, 2n\}" />, there exist two that are relatively prime
          (consecutive integers are always coprime — pigeonhole on pairs{' '}
          <KaTeXRenderer math="\{1,2\}, \{3,4\}, \ldots" />).
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="a \equiv b \pmod{n} \;\Longrightarrow\; n \mid (a - b)" display />
      </div>
    ),
    insight:
      'Modular arithmetic is a natural pigeonhole system. The residues mod n are n holes — any n+1 integers guarantee a collision, which means a divisible difference.',
  },
  {
    id: 'combinatorics-apps',
    title: 'Applications in Combinatorics',
    simple:
      'Pigeonhole proves existence results in graphs and sets: in any group of 6 people, either 3 are mutual friends or 3 are mutual strangers (Ramsey theory connection).',
    analogy:
      'At a party of 6 people, pick one person (Alice). She has 5 relationships: each is either friend or stranger. By pigeonhole, at least ⌈5/2⌉ = 3 are the same type. Those 3 form a triangle of the same relationship type — or one pair among them is opposite, collapsing to the other type. Either way, a monochromatic triangle exists.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>R(3,3) = 6:</strong> The Ramsey number R(3,3) = 6 is proved using pigeonhole. In any
          2-coloring of the edges of <KaTeXRenderer math="K_6" /> (complete graph on 6 vertices), there
          exists a monochromatic triangle.
        </p>
        <p>
          <strong>Handshake lemma connection:</strong> At any party, the number of people who have shaken
          an odd number of hands is always even. This follows from the degree-sum formula, but pigeonhole
          arguments often appear alongside: if more than half the people have shaken hands with everyone,
          certain structural properties are forced.
        </p>
        <p>
          <strong>Erdős–Szekeres theorem:</strong> Any sequence of{' '}
          <KaTeXRenderer math="n^2 + 1" /> distinct real numbers contains either an increasing or
          decreasing subsequence of length <KaTeXRenderer math="n + 1" />. Pigeonhole assigns each
          element a pair (inc-length, dec-length); with only <KaTeXRenderer math="n^2" /> possible pairs
          and <KaTeXRenderer math="n^2 + 1" /> elements, a collision forces the result.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="R(3,3) = 6" display />
        <p className="text-xs text-muted-foreground mt-1">
          Any 2-coloring of K₆ edges has a monochromatic triangle.
        </p>
      </div>
    ),
    insight:
      'Ramsey theory is essentially "pigeonhole on steroids" — it guarantees structure in large enough systems. The principle extends from pairs to hypergraphs and higher-dimensional objects.',
  },
  {
    id: 'cs-applications',
    title: 'Applications in Computer Science',
    simple:
      'Hash collisions are inevitable: if you hash more keys than you have buckets, at least two keys will collide. This is the pigeonhole principle directly applied to data structures.',
    analogy:
      'A filing cabinet with 100 drawers. You have 101 documents. No matter how cleverly you assign drawer numbers, at least one drawer will have 2+ documents. A hash table is the same: more keys than buckets means collision.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Hash tables:</strong> A hash function maps keys to <KaTeXRenderer math="m" />{' '}
          buckets. If <KaTeXRenderer math="n > m" /> keys are inserted, pigeonhole guarantees at least
          one bucket has <KaTeXRenderer math="\geq 2" /> keys — a collision. This is why collision
          resolution (chaining, open addressing) is mandatory.
        </p>
        <p>
          <strong>Lossy compression:</strong> Mapping <KaTeXRenderer math="2^n" /> possible n-bit
          strings to fewer than <KaTeXRenderer math="2^n" /> compressed strings means some inputs
          produce identical outputs — lossless compression cannot shrink all inputs.
        </p>
        <p>
          <strong>Load balancing:</strong> Distributing <KaTeXRenderer math="n" /> tasks across{' '}
          <KaTeXRenderer math="k" /> servers: at least one server gets{' '}
          <KaTeXRenderer math="\lceil n/k \rceil" /> tasks. This lower bound guides algorithm design
          for fair scheduling.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="n \text{ keys},\; m \text{ buckets},\; n > m \;\Longrightarrow\; \exists \text{ collision}" display />
      </div>
    ),
    insight:
      'The birthday paradox is a probabilistic pigeonhole: with 365 days, you only need 23 people for a >50% collision chance. The "paradox" is that 23 << 365 — collisions happen far sooner than intuition suggests.',
  },
  {
    id: 'classic-problems',
    title: 'Classic Problems',
    simple:
      'The birthday paradox, the sock drawer problem, and the hair-counting problem are all solved by pigeonhole. They share the same structure: more items than categories forces a collision.',
    analogy:
      'Sock drawer: 10 black + 10 white socks, pitch dark. You must pull socks out one by one. After pulling 3, you are guaranteed a matching pair — 2 colors (holes), 3 socks (pigeons). No luck needed, pure math.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Birthday paradox (pigeonhole version):</strong> In a group of 367 people (including
          Feb 29), at least two share a birthday. With 366 possible birthdays, 367 forces a collision.
          The probabilistic version asks when the probability exceeds 50% — that happens at just 23
          people.
        </p>
        <p>
          <strong>Sock drawer:</strong> <KaTeXRenderer math="n" /> colors of socks, pull{' '}
          <KaTeXRenderer math="n + 1" /> socks → guaranteed pair. For the "guarantee{' '}
          <KaTeXRenderer math="r" /> of same color" variant, pull{' '}
          <KaTeXRenderer math="n(r-1) + 1" /> socks.
        </p>
        <p>
          <strong>Hair counting:</strong> A city of 1 million people. No human has more than 500,000
          hairs. By pigeonhole (1,000,000 pigeons, 500,000 holes), at least 2 people have the exact same
          number of hairs.
        </p>
      </div>
    ),
    insight:
      'These problems are "aha moment" generators. Once you see the pigeonhole structure, the answer becomes trivial — the insight is recognizing which items are pigeons and which are holes.',
  },
  {
    id: 'proofs',
    title: 'The Principle in Proofs',
    simple:
      'Pigeonhole is a proof technique, not a formula. You use it by defining what the "pigeons" are (your objects) and what the "holes" are (categories/properties), then showing there are more pigeons than holes.',
    analogy:
      'Like a detective: you have 5 suspects (pigeons) and 4 alibis (holes). At least two suspects share an alibi. You do not know which two, but you know a pair exists. Pigeonhole is the detective\'s guarantee.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Step 1 — Identify pigeons:</strong> What objects are you counting or distributing?
          Examples: people, numbers, points, edges in a graph.
        </p>
        <p>
          <strong>Step 2 — Identify holes:</strong> What categories or containers classify your pigeons?
          Examples: birthdays, remainders mod n, color classes, geometric regions.
        </p>
        <p>
          <strong>Step 3 — Count:</strong> Show <KaTeXRenderer math="|\text{pigeons}| > |\text{holes}|" />{' '}
          (basic) or <KaTeXRenderer math="|\text{pigeons}| \geq k(r-1) + 1" /> (generalized).
        </p>
        <p>
          <strong>Step 4 — Conclude:</strong> At least one hole has the desired number of pigeons.
        </p>
        <p>
          The art is in the choice of holes. For the Erdős–Szekeres theorem, each element is pigeonholed
          by (inc-length, dec-length). For the remainder theorem, the holes are residues mod n. The same
          set of objects can be pigeonholed in multiple ways, yielding different theorems.
        </p>
      </div>
    ),
    insight:
      'When stuck on an existence proof, try pigeonhole. If you can partition your objects into fewer categories than you have objects, something must repeat — and that repetition is your proof.',
  },
]
