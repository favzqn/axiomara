import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const functionsTheory: TheoryTopic[] = [
  {
    id: 'what-is-a-function',
    title: 'What is a Function?',
    simple:
      'A function is a rule that assigns exactly one output to each input. Every input in the domain produces one and only one output in the codomain.',
    analogy:
      'Think of a vending machine: you press one button (input), you get one specific snack (output). You cannot press one button and get two different snacks — that would break the function rule. An ATM is another example: one debit card PIN maps to exactly one account.',
    notation: (
      <div className="space-y-1">
        <p>
          A function <KaTeXRenderer math="f: A \to B" /> maps elements from domain{' '}
          <KaTeXRenderer math="A" /> to codomain <KaTeXRenderer math="B" />.
        </p>
        <p>
          Notation: <KaTeXRenderer math="f(x) = y" /> means{' '}
          <KaTeXRenderer math="x \mapsto y" />.
        </p>
        <p>
          The vertical line test: if a graph crosses a vertical line more than once,
          it is <em>not</em> a function.
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          Formally, a function <KaTeXRenderer math="f: A \to B" /> is a subset of the
          Cartesian product <KaTeXRenderer math="A \times B" /> such that for every{' '}
          <KaTeXRenderer math="a \in A" />, there exists exactly one{' '}
          <KaTeXRenderer math="b \in B" /> with <KaTeXRenderer math="(a,b) \in f" />.
        </p>
        <p>
          In computer science, functions are first-class citizens — they can be passed
          as arguments, returned from other functions, and composed. This mirrors the
          mathematical notion precisely: a pure function with no side effects behaves
          exactly like a mathematical mapping.
        </p>
        <p>
          Email addresses serve as a real-life function: a person (domain) has exactly
          one primary email (codomain). Two people cannot share a single primary email
          (injective depends), and not every possible email string is someone's address
          (surjective depends).
        </p>
      </>
    ),
    insight:
      'The "exactly one output" rule is what distinguishes a function from a general relation. A relation can map one input to multiple outputs; a function cannot.',
  },
  {
    id: 'domain-codomain-range',
    title: 'Domain, Codomain, and Range',
    simple:
      'The domain is the set of all possible inputs. The codomain is the set of allowed outputs. The range is the set of outputs that actually get used.',
    analogy:
      'Imagine a class exam. The domain is the set of students taking the test. The codomain is the set of all possible grades {A, B, C, D, F}. The range is the set of grades actually given — maybe everyone got A or B, so the range is just {A, B}. The range is always a subset of the codomain.',
    notation: (
      <div className="space-y-1">
        <p>
          For <KaTeXRenderer math="f: A \to B" />:
        </p>
        <p>
          Domain <KaTeXRenderer math="A" /> = all valid inputs.
        </p>
        <p>
          Codomain <KaTeXRenderer math="B" /> = all possible outputs.
        </p>
        <p>
          Range{' '}
          <KaTeXRenderer math="\text{range}(f) = \{f(x) : x \in A\} \subseteq B" />
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          The distinction between codomain and range is crucial. The codomain is part
          of the function's definition — it is declared. The range is discovered by
          actually applying the function.
        </p>
        <p>
          This distinction is key to understanding surjectivity: a function is
          surjective precisely when range = codomain.
        </p>
        <p>
          In programming, the codomain corresponds to a function's return type (e.g.,{' '}
          <code>number</code>), while the range is the set of values actually returned
          at runtime (e.g., only positive integers). Type systems track codomain;
          tests verify range.
        </p>
      </>
    ),
    insight:
      'Range ⊆ Codomain always. The codomain is what you promise; the range is what you deliver.',
  },
  {
    id: 'injective',
    title: 'Injective (One-to-One)',
    simple:
      'A function is injective if no two different inputs produce the same output. Each output has at most one pre-image.',
    analogy:
      'Think of biometric fingerprint systems: no two people share the same fingerprint. If every person maps to a unique fingerprint, the mapping is injective. Student ID cards work the same way — each student has a unique ID number.',
    notation: (
      <div className="space-y-1">
        <p>
          <KaTeXRenderer math="f \text{ is injective} \iff \forall x_1, x_2 \in A: f(x_1) = f(x_2) \implies x_1 = x_2" />
        </p>
        <p>
          Equivalently:{' '}
          <KaTeXRenderer math="x_1 \neq x_2 \implies f(x_1) \neq f(x_2)" />
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          Injectivity means the function never "collapses" two inputs into one output.
          Graphically, any horizontal line crosses the graph at most once (the
          horizontal line test).
        </p>
        <p>
          Not every function is injective.{' '}
          <KaTeXRenderer math="f(x) = x^2" /> is not injective over{' '}
          <KaTeXRenderer math="\mathbb{R}" /> because{' '}
          <KaTeXRenderer math="f(3) = f(-3) = 9" />. However, restricting the domain
          to <KaTeXRenderer math="[0, \infty)" /> makes it injective.
        </p>
        <p>
          In Cantor's work on cardinality, injective functions are used to show that{' '}
          <KaTeXRenderer math="|A| \leq |B|" /> — if an injective function exists from{' '}
          <KaTeXRenderer math="A" /> to <KaTeXRenderer math="B" />, then{' '}
          <KaTeXRenderer math="A" /> has at most as many elements as{' '}
          <KaTeXRenderer math="B" />.
        </p>
      </>
    ),
    insight:
      'Injective functions preserve distinctness — they never merge inputs. This makes them reversible on their range.',
  },
  {
    id: 'surjective',
    title: 'Surjective (Onto)',
    simple:
      'A function is surjective if every element in the codomain is actually hit by some input. No output is left untouched.',
    analogy:
      'Imagine assigning students to seats in a classroom where every seat must be filled. If every single seat has at least one student, the assignment is surjective — no empty seats remain. Every slot in the codomain is "on" (occupied).',
    notation: (
      <div className="space-y-1">
        <p>
          <KaTeXRenderer math="f \text{ is surjective} \iff \forall b \in B, \exists a \in A: f(a) = b" />
        </p>
        <p>
          Equivalently: <KaTeXRenderer math="\text{range}(f) = B" /> (the codomain).
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          Surjectivity requires that the range equals the codomain — every possible
          output value is actually achieved by some input.
        </p>
        <p>
          Consider <KaTeXRenderer math="f: \mathbb{R} \to \mathbb{R}, f(x) = x^2" />.
          This is not surjective because negative numbers are never produced —{' '}
          <KaTeXRenderer math="\text{range}(f) = [0, \infty) \neq \mathbb{R}" />.
        </p>
        <p>
          In Cantor's framework, surjectivity connects to the idea that a surjective
          function <KaTeXRenderer math="f: A \to B" /> implies{' '}
          <KaTeXRenderer math="|B| \leq |A|" /> — every element of{' '}
          <KaTeXRenderer math="B" /> is "covered" by some element of{' '}
          <KaTeXRenderer math="A" />.
        </p>
      </>
    ),
    insight:
      'A surjective function ensures no output value is wasted. It maximizes the coverage of the codomain.',
  },
  {
    id: 'bijective',
    title: 'Bijective (One-to-One Correspondence)',
    simple:
      'A function is bijective if it is both injective and surjective — every input maps to a unique output, and every output is used exactly once.',
    analogy:
      'A perfect matching between dance partners: every person has exactly one partner, and no one is left out. Every slot on the left pairs with exactly one slot on the right, and every slot on the right is taken. This is a one-to-one correspondence.',
    notation: (
      <div className="space-y-1">
        <p>
          <KaTeXRenderer math="f \text{ is bijective} \iff f \text{ is injective AND surjective}" />
        </p>
        <p>
          Equivalently:{' '}
          <KaTeXRenderer math="\forall b \in B, \exists! a \in A: f(a) = b" /> (exactly
          one pre-image for each output).
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          Bijections are the gold standard of functions. They establish a perfect
          one-to-one correspondence between two sets, meaning{' '}
          <KaTeXRenderer math="|A| = |B|" /> — the sets have the same cardinality.
        </p>
        <p>
          This is the foundation of Cantor's cardinality theory. Two sets are said to
          have the same cardinality if and only if there exists a bijection between
          them. Surprisingly, this works even for infinite sets — there is a bijection
          between <KaTeXRenderer math="\mathbb{N}" /> and{' '}
          <KaTeXRenderer math="\mathbb{Z}" />, so they have the same cardinality!
        </p>
        <p>
          In programming, bijective functions are the basis of lossless
          encoding/decoding schemes (e.g., UTF-8, encryption ciphers). Every encoded
          value can be uniquely decoded back — no information is lost.
        </p>
      </>
    ),
    insight:
      'Bijective functions are invertible. If a function is bijective, its inverse exists and is also bijective.',
  },
  {
    id: 'composition',
    title: 'Composition of Functions',
    simple:
      'Function composition chains two functions: apply the first function, then apply the second to the result. Written as g ∘ f, meaning "first f, then g."',
    analogy:
      'An assembly line: Machine 1 (function f) cuts raw wood into planks. Machine 2 (function g) paints the planks. The composition g ∘ f takes raw wood and outputs painted planks. The output of f becomes the input of g.',
    notation: (
      <div className="space-y-1">
        <p>
          <KaTeXRenderer math="(g \circ f)(x) = g(f(x))" />
        </p>
        <p>
          Domain of <KaTeXRenderer math="g \circ f" /> ={' '}
          <KaTeXRenderer math="\{x \in \text{dom}(f) : f(x) \in \text{dom}(g)\}" />
        </p>
        <p>
          Composition is <strong>associative</strong>:{' '}
          <KaTeXRenderer math="h \circ (g \circ f) = (h \circ g) \circ f" />
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          For composition <KaTeXRenderer math="g \circ f" /> to be defined, the range
          of <KaTeXRenderer math="f" /> must be a subset of the domain of{' '}
          <KaTeXRenderer math="g" /> — the output of f must be valid input for g.
        </p>
        <p>
          Composition is generally <strong>not commutative</strong>:{' '}
          <KaTeXRenderer math="g \circ f \neq f \circ g" /> in most cases. The order
          matters.
        </p>
        <p>
          Key theorems:
        </p>
        <ul className="list-disc ml-5 space-y-1">
          <li>
            If <KaTeXRenderer math="f" /> and <KaTeXRenderer math="g" /> are both
            injective, then <KaTeXRenderer math="g \circ f" /> is injective.
          </li>
          <li>
            If <KaTeXRenderer math="f" /> and <KaTeXRenderer math="g" /> are both
            surjective, then <KaTeXRenderer math="g \circ f" /> is surjective.
          </li>
          <li>
            If <KaTeXRenderer math="f" /> and <KaTeXRenderer math="g" /> are both
            bijective, then <KaTeXRenderer math="g \circ f" /> is bijective.
          </li>
        </ul>
        <p>
          In CS, function composition is fundamental: Unix pipes{' '}
          <code>cmd1 | cmd2</code>, method chaining, and monadic composition all
          mirror mathematical function composition.
        </p>
      </>
    ),
    insight:
      'Composition builds complex transformations from simple ones. Every program is ultimately a composition of functions.',
  },
  {
    id: 'inverse-functions',
    title: 'Inverse Functions',
    simple:
      'The inverse function "undoes" what the original function does. If f sends a to b, then f⁻¹ sends b back to a.',
    analogy:
      'Encryption and decryption: if f encrypts a message (plaintext → ciphertext), then f⁻¹ decrypts it (ciphertext → plaintext). They are perfect reverses. Without a bijective encryption function, you could not uniquely recover the original message.',
    notation: (
      <div className="space-y-1">
        <p>
          <KaTeXRenderer math="f^{-1}(f(x)) = x \text{ and } f(f^{-1}(y)) = y" />
        </p>
        <p>
          <KaTeXRenderer math="f^{-1}" /> exists{' '}
          <KaTeXRenderer math="\iff f \text{ is bijective}" />.
        </p>
        <p>
          <KaTeXRenderer math="(g \circ f)^{-1} = f^{-1} \circ g^{-1}" /> (the
          "socks and shoes" property — reverse the order).
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          Only bijective functions have inverses. If a function is not injective,
          we cannot determine which input produced a given output. If it is not
          surjective, there are codomain elements with no pre-image.
        </p>
        <p>
          The graph of <KaTeXRenderer math="f^{-1}" /> is the reflection of{' '}
          <KaTeXRenderer math="f" /> across the line{' '}
          <KaTeXRenderer math="y = x" />.
        </p>
        <p>
          In CS, hash functions aim to be injective (no collisions) to enable
          reverse lookup. Cryptographic encryption must be bijective so that
          decryption (the inverse) is possible. One-way functions (like SHA-256)
          are deliberately designed to have no computable inverse.
        </p>
      </>
    ),
    insight:
      'A function and its inverse cancel each other out: applying both in sequence returns you to the starting point. This is why bijectivity is essential.',
  },
  {
    id: 'floor-ceiling',
    title: 'Floor and Ceiling Functions',
    simple:
      'The floor function ⌊x⌋ rounds x down to the nearest integer. The ceiling function ⌈x⌉ rounds x up. They are functions from real numbers to integers.',
    analogy:
      'Pagination: if 17 items fit 5 per page, ⌈17/5⌉ = ⌈3.4⌉ = 4 pages needed. Age groups: someone who is 27.3 years old has an age-floor of 27. Byte allocation: allocating ⌈n/8⌉ bytes to store n bits.',
    notation: (
      <div className="space-y-1">
        <p>
          Floor: <KaTeXRenderer math="\lfloor x \rfloor = \max\{n \in \mathbb{Z} : n \leq x\}" />
        </p>
        <p>
          Ceiling: <KaTeXRenderer math="\lceil x \rceil = \min\{n \in \mathbb{Z} : n \geq x\}" />
        </p>
        <p>
          Examples: <KaTeXRenderer math="\lfloor 3.7 \rfloor = 3" />,{' '}
          <KaTeXRenderer math="\lceil 3.7 \rceil = 4" />,{' '}
          <KaTeXRenderer math="\lfloor -1.2 \rfloor = -2" />,{' '}
          <KaTeXRenderer math="\lceil -1.2 \rceil = -1" />
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          Floor and ceiling are functions <KaTeXRenderer math="\mathbb{R} \to \mathbb{Z}" />.
          They are surjective (every integer is the floor/ceiling of itself) but not
          injective (e.g., <KaTeXRenderer math="\lfloor 3.2 \rfloor = \lfloor 3.7 \rfloor = 3" />
          ).
        </p>
        <p>
          Useful identities:
        </p>
        <ul className="list-disc ml-5 space-y-1">
          <li>
            <KaTeXRenderer math="\lfloor x \rfloor \leq x < \lfloor x \rfloor + 1" />
          </li>
          <li>
            <KaTeXRenderer math="\lceil x \rceil - 1 < x \leq \lceil x \rceil" />
          </li>
          <li>
            <KaTeXRenderer math="\lceil x \rceil = -\lfloor -x \rfloor" />
          </li>
          <li>
            <KaTeXRenderer math="\lfloor x + n \rfloor = \lfloor x \rfloor + n" /> for
            integer <KaTeXRenderer math="n" />
          </li>
        </ul>
        <p>
          In CS, floor and ceiling appear everywhere: array indexing, binary search
          midpoint calculation <KaTeXRenderer math="\lfloor (lo+hi)/2 \rfloor" />,
          hash table bucket assignment, and time complexity analysis.
        </p>
      </>
    ),
    insight:
      'Floor and ceiling bridge discrete and continuous mathematics — they extract the integer "skeleton" from real numbers.',
  },
  {
    id: 'recursive-functions',
    title: 'Recursive Functions',
    simple:
      'A recursive function defines its value at a point in terms of its value at smaller points. It needs a base case (stopping condition) and a recursive case (self-reference).',
    analogy:
      'Fibonacci spirals in nature: each number is the sum of the two before it (0, 1, 1, 2, 3, 5, 8, 13...). Sunflower seed patterns, pinecone spirals, and nautilus shells all follow this recursive rule. Fractal patterns repeat the same structure at every scale — each part is a miniature copy of the whole.',
    notation: (
      <div className="space-y-1">
        <p>
          Fibonacci: <KaTeXRenderer math="F(0) = 0, \; F(1) = 1, \; F(n) = F(n-1) + F(n-2)" />
        </p>
        <p>
          Factorial: <KaTeXRenderer math="0! = 1, \; n! = n \cdot (n-1)!" />
        </p>
        <p>
          In computability theory, the <strong>primitive recursive functions</strong>{' '}
          form a strict subset of the <strong>\u03bc-recursive functions</strong>{' '}
          (general recursive), which coincide with Turing-computable functions.
        </p>
      </div>
    ),
    detail: (
      <>
        <p>
          Recursion is the mathematical backbone of induction. Every recursive
          definition must have:
        </p>
        <ul className="list-disc ml-5 space-y-1">
          <li><strong>Base case</strong>: one or more values defined directly.</li>
          <li>
            <strong>Recursive step</strong>: larger values defined using smaller ones.
          </li>
        </ul>
        <p>
          The connection to type theory in CS is deep: recursive types (lists, trees)
          are defined as the least fixed point of a type constructor. The recursor
          (fold/catamorphism) is the universal function over recursive types.
        </p>
        <p>
          Gödel numbering uses recursive functions to encode logical statements as
          numbers, enabling self-reference — the key to proving incompleteness theorems.
        </p>
      </>
    ),
    insight:
      'Recursion is self-similar structure at its purest. Every loop can be rewritten as recursion, but recursion can express things loops cannot easily (tree traversals, divide-and-conquer).',
  },
]
