import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const inductionTheory: TheoryTopic[] = [
  {
    id: 'what-is-induction',
    title: 'What is Proof by Induction?',
    simple:
      'Mathematical induction is a proof technique that establishes a statement for all natural numbers by showing it works for the first number (base case) and that if it works for any number, it must work for the next one (inductive step).',
    analogy:
      'Imagine a chain of dominoes standing in a row. If you knock over the first domino (base case), and every domino falling causes the next one to fall (inductive step), then ALL dominoes will fall. You don\'t need to push each one individually — the chain reaction handles it. This is exactly how induction works: prove the starting point and the chain reaction.',
    detail: (
      <>
        <p>
          Induction is one of the most fundamental proof methods in discrete mathematics. It is
          deeply connected to the <strong>Peano axioms</strong> (1889), which formalize the natural
          numbers. Axiom 5 (the induction axiom) states: if a set S contains 0 and is closed under
          the successor function, then S contains all natural numbers.
        </p>
        <p>
          The <strong>Well-Ordering Principle</strong> states that every non-empty set of natural
          numbers has a least element. This is logically equivalent to induction — you can prove
          either one from the other. If induction somehow failed, there would be a smallest
          counterexample, contradicting the inductive step.
        </p>
        <p>
          Beyond the number line, induction generalizes to <strong>structural induction</strong> in
          computer science, where we prove properties about recursively defined data structures
          (trees, lists, grammars) by showing a base case for the simplest structure and an
          inductive case that builds from smaller structures.
        </p>
      </>
    ),
    notation: (
      <div className="space-y-1">
        <p>
          Induction schema:{' '}
          <KaTeXRenderer math="P(1) \;\land\; \forall k \geq 1,\; [P(k) \Rightarrow P(k+1)] \;\;\Longrightarrow\;\; \forall n \geq 1,\; P(n)" />
        </p>
        <p>
          Well-ordering:{' '}
          <KaTeXRenderer math="S \subseteq \mathbb{N},\; S \neq \emptyset \;\Longrightarrow\; \exists m \in S,\; \forall s \in S,\; m \leq s" />
        </p>
      </div>
    ),
    insight:
      'Induction is not circular reasoning. You never assume what you\'re trying to prove — you prove a specific case (base case) and then prove that truth propagates forward (inductive step). The "assumption" in the inductive step is a conditional: IF P(k) holds, THEN P(k+1) holds.',
  },
  {
    id: 'three-steps',
    title: 'The Three Steps',
    simple:
      'Every induction proof has three parts: (1) Base Case — prove the statement for the smallest n. (2) Inductive Hypothesis — assume the statement for n = k. (3) Inductive Step — use that assumption to prove it for n = k+1.',
    analogy:
      'Climbing a ladder: (1) You can reach the first rung (base case). (2) Whenever you\'re on rung k, you can grab rung k+1 (inductive step). (3) Therefore, you can reach any rung. You never need to plan the whole climb — each step is local.',
    detail: (
      <>
        <p>
          <strong>Formal structure:</strong> To prove <KaTeXRenderer math="\forall n \geq n_0,\; P(n)" />:
        </p>
        <ol className="list-decimal list-inside space-y-1 mt-2">
          <li>
            <strong>Base Case:</strong> Show <KaTeXRenderer math="P(n_0)" /> is true (usually{' '}
            <KaTeXRenderer math="n_0 = 0" /> or <KaTeXRenderer math="n_0 = 1" />
            ).
          </li>
          <li>
            <strong>Inductive Hypothesis:</strong> Fix an arbitrary <KaTeXRenderer math="k \geq n_0" />. Assume{' '}
            <KaTeXRenderer math="P(k)" /> holds.
          </li>
          <li>
            <strong>Inductive Step:</strong> Using the hypothesis <KaTeXRenderer math="P(k)" />
            , prove <KaTeXRenderer math="P(k+1)" />.
          </li>
        </ol>
        <p className="mt-2">
          The key logical structure is:{' '}
          <KaTeXRenderer math="P(k) \Rightarrow P(k+1)" /> — this is a{' '}
          <strong>universal conditional</strong>: for ANY k ≥ n₀, the implication holds. We don't
          prove P(k) is true; we prove that IF it's true, THEN P(k+1) follows.
        </p>
      </>
    ),
    notation: (
      <div className="space-y-1">
        <p>
          Goal: <KaTeXRenderer math="P(n_0),\quad P(k) \Rightarrow P(k+1),\quad \therefore \forall n \geq n_0,\; P(n)" />
        </p>
      </div>
    ),
    insight:
      'The base case is not optional. Without it, the chain reaction has nothing to start from. A common mistake is writing a beautiful inductive step but forgetting to verify the base case.',
  },
  {
    id: 'simple-induction',
    title: 'Simple Induction',
    simple:
      'Simple (weak) induction uses exactly one previous case — assume P(k) and prove P(k+1). This is sufficient for most sum formulas, divisibility proofs, and inequality proofs.',
    analogy:
      'Stacking plates: each plate rests on the one directly below it. Plate k+1 only needs plate k to be there. It doesn\'t need plates k−1, k−2, etc.',
    detail: (
      <>
        <p>
          <strong>Example 1 — Sum of first n odd numbers:</strong>
        </p>
        <p>
          Claim: <KaTeXRenderer math="1 + 3 + 5 + \cdots + (2n-1) = n^2" display />
        </p>
        <p>
          Base case: n=1, <KaTeXRenderer math="1 = 1^2" /> ✓
        </p>
        <p>
          Inductive step:{' '}
          <KaTeXRenderer math="\sum_{i=1}^{k+1}(2i-1) = k^2 + (2k+1) = (k+1)^2" /> ✓
        </p>
        <p className="mt-3">
          <strong>Example 2 — Divisibility:</strong> Prove <KaTeXRenderer math="6 \mid (n^3 - n)" /> for all{' '}
          <KaTeXRenderer math="n \geq 1" />.
        </p>
        <p>
          Note: <KaTeXRenderer math="n^3 - n = n(n-1)(n+1)" /> — product of 3 consecutive integers,
          always divisible by 2 and 3.
        </p>
        <p className="mt-3">
          <strong>Example 3 — Inequality:</strong> Prove <KaTeXRenderer math="2^n > n^2" /> for{' '}
          <KaTeXRenderer math="n \geq 5" />. This is a case of extended induction starting at n₀ = 5.
        </p>
      </>
    ),
    notation: (
      <div className="space-y-1">
        <p>
          Standard form: <KaTeXRenderer math="P(1) \land [\forall k \geq 1: P(k) \Rightarrow P(k+1)] \Rightarrow \forall n \geq 1: P(n)" />
        </p>
      </div>
    ),
    insight:
      'Simple induction is sufficient when the truth of P(k+1) depends only on P(k). If you need multiple prior cases, use strong induction instead.',
  },
  {
    id: 'strong-induction',
    title: 'Strong Induction',
    simple:
      'Strong induction assumes P(j) for ALL j from the base case up to k, then proves P(k+1). You get a bigger toolkit — sometimes you need more than just the previous case.',
    analogy:
      'Imagine building an arch. Each brick needs support from multiple bricks below it, not just the one directly underneath. Strong induction gives you access to all the bricks you\'ve already placed.',
    detail: (
      <>
        <p>
          <strong>Formal difference:</strong> In simple induction, you assume P(k). In strong
          induction, you assume <KaTeXRenderer math="P(1) \land P(2) \land \cdots \land P(k)" /> — that is,
          P(j) for every j from 1 to k.
        </p>
        <p>
          Despite the name, strong induction is <strong>logically equivalent</strong> to simple
          induction. You can prove either from the other. The difference is purely practical: some
          proofs are much easier with the stronger hypothesis.
        </p>
        <p className="mt-3">
          <strong>Example 1 — Every integer ≥ 2 has a prime factorization:</strong>
        </p>
        <p>
          Base case: 2 is prime. Inductive step: If <KaTeXRenderer math="k+1" /> is prime, done. If
          composite, <KaTeXRenderer math="k+1 = a \cdot b" /> where{' '}
          <KaTeXRenderer math="2 \leq a, b \leq k" />. By strong hypothesis, both a and b have prime
          factorizations, so does k+1.
        </p>
        <p className="mt-3">
          <strong>Example 2 — Coin problem:</strong> Prove every amount ≥ 12 cents can be formed
          with 3-cent and 5-cent coins.
        </p>
        <p>
          Base cases: 12 = 3+3+3+3, 13 = 3+5+5, 14 = 3+3+3+5, 15 = 5+5+5. Inductive step: if
          we can make k cents, we can make k+3 cents by adding a 3-cent coin. The four base cases
          cover all residues mod 3.
        </p>
        <p className="mt-3">
          <strong>Example 3 — Fibonacci:</strong> Prove{' '}
          <KaTeXRenderer math="F_n \leq 2^n" /> where <KaTeXRenderer math="F_n = F_{n-1} + F_{n-2}" />.
          Since each Fibonacci number depends on TWO predecessors, simple induction alone isn't
          enough — we need the strong form.
        </p>
      </>
    ),
    notation: (
      <div className="space-y-1">
        <p>
          Strong form: <KaTeXRenderer math="[\forall k \geq n_0: (\forall j,\; n_0 \leq j \leq k \Rightarrow P(j)) \Rightarrow P(k+1)] \Rightarrow \forall n \geq n_0: P(n)" />
        </p>
      </div>
    ),
    insight:
      'The well-ordering principle and strong induction are two faces of the same coin. If you can show that a minimal counterexample leads to a contradiction, you\'ve essentially done strong induction.',
  },
  {
    id: 'extended-induction',
    title: 'Extended Induction',
    simple:
      'Extended induction starts from some n₀ ≠ 1 (or 0). Instead of proving P(1), you prove P(n₀), then show P(k) ⟹ P(k+1) for all k ≥ n₀. Useful when a statement is only true from a certain point onward.',
    analogy:
      'A roller coaster has a minimum height requirement. Kids shorter than n₀ can\'t ride, but once you\'re tall enough (base case at n₀), every subsequent height also works (the track continues).',
    detail: (
      <>
        <p>
          Many mathematical statements don't hold for small values. For example,{' '}
          <KaTeXRenderer math="2^n > n^2" /> fails for n = 2, 3, 4 but holds for all{' '}
          <KaTeXRenderer math="n \geq 5" />. Extended induction handles this naturally.
        </p>
        <p>
          <strong>Structure:</strong> To prove <KaTeXRenderer math="\forall n \geq n_0,\; P(n)" />:
        </p>
        <ol className="list-decimal list-inside space-y-1 mt-2">
          <li>
            Base case: Verify <KaTeXRenderer math="P(n_0)" />
          </li>
          <li>
            Inductive step: For all <KaTeXRenderer math="k \geq n_0" />,{' '}
            <KaTeXRenderer math="P(k) \Rightarrow P(k+1)" />
          </li>
        </ol>
        <p className="mt-2">
          Another example: Prove <KaTeXRenderer math="n! > 2^n" /> for{' '}
          <KaTeXRenderer math="n \geq 4" />.
        </p>
        <p>
          Base: <KaTeXRenderer math="4! = 24 > 16 = 2^4" /> ✓. Step:{' '}
          <KaTeXRenderer math="(k+1)! = (k+1) \cdot k! > (k+1) \cdot 2^k \geq 5 \cdot 2^k > 2 \cdot 2^k = 2^{k+1}" />{' '}
          for <KaTeXRenderer math="k \geq 4" />.
        </p>
      </>
    ),
    notation: (
      <div className="space-y-1">
        <p>
          <KaTeXRenderer math="P(n_0) \land [\forall k \geq n_0: P(k) \Rightarrow P(k+1)] \Rightarrow \forall n \geq n_0: P(n)" />
        </p>
      </div>
    ),
    insight:
      'The starting point n₀ is part of the proof strategy. Choosing the right n₀ often requires checking small cases first to find where the pattern "turns on."',
  },
  {
    id: 'common-mistakes',
    title: 'Common Mistakes',
    simple:
      'The two most dangerous errors in induction: forgetting the base case, and accidentally assuming what you\'re trying to prove. The "horse paradox" is a famous example of what goes wrong.',
    analogy:
      'The Horse Paradox: "All horses are the same color." Flawed proof: In a group of 1 horse, obviously all same color. Assume any k horses are same color. For k+1 horses, remove one — the remaining k are same color. Put it back, remove a different one — again k are same color. So all k+1 are the same. The flaw? The inductive step breaks at k = 1: when you remove one horse from 2, the remaining groups of 1 don\'t overlap, so you can\'t "bridge" the colors.',
    detail: (
      <>
        <p>
          <strong>Mistake 1: Missing or incorrect base case.</strong>
        </p>
        <p>
          Consider "proving" <KaTeXRenderer math="n = n + 1" /> for all n. The inductive step "works"{' '}
          <em>if</em> you assume P(k): <KaTeXRenderer math="k = k + 1 \Rightarrow k + 1 = k + 2" />.
          But the base case 0 = 1 fails. Without a valid base case, the induction collapses.
        </p>
        <p className="mt-3">
          <strong>Mistake 2: The inductive step doesn't actually use the hypothesis.</strong>
        </p>
        <p>
          If your "proof" of P(k+1) doesn't invoke P(k), you haven't done induction — you've just
          shown P(k+1) directly (or made an error). The whole power of induction is the chain
          reaction: each step feeds the next.
        </p>
        <p className="mt-3">
          <strong>Mistake 3: Off-by-one errors.</strong>
        </p>
        <p>
          Proving P(k) ⟹ P(k+2) instead of P(k) ⟹ P(k+1) only covers every other integer. The
          inductive step must advance by exactly 1 (or you need multiple base cases to compensate).
        </p>
      </>
    ),
    insight:
      'Always write the base case first. If the base case is hard, your statement might be wrong. If the inductive step is hard, try strong induction. If both are easy, double-check you\'re not assuming the conclusion.',
  },
  {
    id: 'applications',
    title: 'Real-World Applications',
    simple:
      'Induction is the backbone of algorithm correctness proofs. Every time you prove a loop invariant, verify a recursive function, or reason about a recursively defined data structure, you\'re doing induction.',
    analogy:
      'Testing a bridge: you test that the first segment holds weight (base case), and that if segment k holds, segment k+1 also holds (inductive step). You don\'t need to test every segment individually — the structural argument guarantees all segments are sound.',
    detail: (
      <>
        <p>
          <strong>Loop invariants:</strong> To prove a while-loop is correct, find an invariant I
          that (1) holds before the loop starts, (2) is preserved by each iteration, and (3) implies
          the postcondition when the loop ends. This is induction: I(0) holds (base case), I(k)
          ⟹ I(k+1) (inductive step).
        </p>
        <p>
          <strong>Recursive programs:</strong> To prove a recursive function f is correct: (1) Show f
          works on base-case inputs (base case). (2) Assume f works on smaller inputs (inductive
          hypothesis — justified by the well-foundedness of the recursion). (3) Show f works on the
          current input by composing the recursive calls (inductive step).
        </p>
        <p>
          <strong>Structural induction:</strong> For a binary tree, to prove property P for all
          trees: (1) P holds for a leaf (base case). (2) If P holds for subtrees L and R, then P
          holds for the node with children L and R (inductive step). This proves P for ALL trees.
        </p>
        <p>
          <strong>Data structure invariants:</strong> Red-black trees, AVL trees, and heaps all use
          induction to prove that insertions and deletions maintain the structural invariant.
        </p>
      </>
    ),
    insight:
      'In programming, recursion and induction are duals. Every recursive definition implicitly defines an inductive proof obligation. If you can write the recursion, you can prove its correctness by induction on the same well-founded order.',
  },
  {
    id: 'historical-context',
    title: 'Historical Context',
    simple:
      'The earliest known use of induction is in Euclid\'s Elements (c. 300 BCE) for proving infinite primes. Blaise Pascal formalized it in 1665. Giuseppe Peano made it an axiom in 1889. Today, induction is embedded in proof assistants like Lean and Coq.',
    analogy:
      'Pascal saw induction like a staircase: you can always take the next step. Peano encoded this into the very DNA of arithmetic. Modern proof assistants turn the staircase into a machine — they verify each step mechanically, so no step can be wrong.',
    detail: (
      <>
        <p>
          <strong>Blaise Pascal (1623–1662):</strong> In <em>Traité du triangle arithmétique</em>{' '}
          (1665), Pascal gave one of the first explicit formulations of induction to prove
          properties of binomial coefficients. His "proof by infinite descent" was a precursor.
        </p>
        <p>
          <strong>Giuseppe Peano (1858–1932):</strong> His <em>Arithmetices Principia</em> (1889)
          included the induction axiom as Axiom 9 (now Axiom 5 in modern formulations): "If S is a
          set containing 0, and if for every n in S, the successor of n is also in S, then S
          contains all natural numbers."
        </p>
        <p>
          <strong>Richard Dedekind (1831–1916):</strong> Independently developed a similar induction
          principle in <em>Was sind und was sollen die Zahlen?</em> (1888), framing it in terms of
          chains and closures.
        </p>
        <p>
          <strong>Terence Tao</strong> (Fields Medal, 2006) extensively uses induction in his{' '}
          <em>Analysis I</em> and <em>Analysis II</em> textbooks, demonstrating its role as a
          foundational tool for real analysis. He emphasizes the equivalence between induction,
          well-ordering, and the principle of strong induction, showing that choosing the right
          form is a strategic decision.
        </p>
        <p>
          <strong>Modern proof assistants:</strong> In Lean 4, Coq, and Isabelle/HOL, induction is
          the primary proof mechanism. The <code>induction</code> tactic in Lean applies the
          appropriate induction principle automatically. Every recursive function in a proof
          assistant generates a corresponding induction principle — this is the Curry-Howard
          correspondence in action (proofs as programs, induction as recursion).
        </p>
      </>
    ),
    insight:
      'Mathematical induction is not just a proof technique — it is a defining axiom of the natural numbers. The Peano axioms are incomplete without it. In modern mathematics and computer science, induction is both the most common proof method and the most mechanizable one.',
  },
]
