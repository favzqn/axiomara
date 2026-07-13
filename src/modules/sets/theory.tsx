import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const setsTheory: TheoryTopic[] = [
  {
    id: 'what-is-a-set',
    title: 'What is a Set?',
    simple: 'A set is just a collection of distinct objects grouped together. The objects can be anything — numbers, letters, shapes, or even other sets.',
    analogy: 'Think of a set like a bag. You throw things into it, but you never put the same thing in twice. A bag with {apple, banana, cherry} is a set of fruits. The order doesn\'t matter — {apple, banana, cherry} is the same bag as {cherry, apple, banana}.',
    detail: (
      <p>In mathematics, we write sets inside curly braces. Each object inside is called an <strong>element</strong>. If we have a set of students in a class, each student is an element of that set.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>A set of numbers: <KaTeXRenderer math="A = \{1, 2, 3, 4\}" /></p>
        <p>An empty set (nothing inside): <KaTeXRenderer math="\emptyset = \{\}" /></p>
        <p>Element membership: <KaTeXRenderer math="2 \in A" /> means "2 is in set A"</p>
        <p>Non-membership: <KaTeXRenderer math="5 \notin A" /> means "5 is not in set A"</p>
      </div>
    ),
    insight: 'The order of elements doesn\'t matter, and duplicates are ignored. {1, 2, 2, 3} is the same as {1, 2, 3}.',
  },
  {
    id: 'subsets',
    title: 'Subsets',
    simple: 'A set B is a subset of set A if every element of B is also in A. B lives entirely inside A.',
    analogy: 'Imagine a lunchbox (set A) containing a sandwich, an apple, and a cookie. If you take out just the sandwich and apple into a smaller box (set B), then B is a subset of A — everything in B was already in A.',
    detail: (
      <p>We say B is a <strong>proper subset</strong> of A if B is smaller than A — it has fewer elements but all of them are in A. Every set is a subset of itself. The empty set is a subset of every set.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Subset: <KaTeXRenderer math="B \subseteq A" /> — "B is a subset of A"</p>
        <p>Proper subset: <KaTeXRenderer math="B \subset A" /> — "B is strictly inside A"</p>
        <p>If <KaTeXRenderer math="A = \{1,2,3\}" />, then <KaTeXRenderer math="\{1,2\} \subset A" /></p>
      </div>
    ),
    insight: 'The empty set is a subset of everything, and everything is a subset of the universal set.',
  },
  {
    id: 'universal-and-complement',
    title: 'Universal Set & Complement',
    simple: 'The universal set is the "big box" that contains everything we care about. The complement of a set is everything in the universal set that is NOT in that set.',
    analogy: 'Imagine a classroom where the universal set is all students. If set A = {students wearing red}, then the complement of A = {students NOT wearing red}. They together make up the whole class.',
    detail: (
      <p>The complement flips membership: if something is in A, it's not in A\'s complement, and vice versa. Together, a set and its complement always make up the entire universal set.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Complement of A: <KaTeXRenderer math="\overline{A}" /></p>
        <p>A set and its complement: <KaTeXRenderer math="A \cup \overline{A} = U" /></p>
        <p>No overlap: <KaTeXRenderer math="A \cap \overline{A} = \emptyset" /></p>
      </div>
    ),
    insight: 'The complement of the complement brings you back to the original set.',
  },
  {
    id: 'union',
    title: 'Union (A ∪ B)',
    simple: 'The union of two sets is everything that appears in either set (or both). Merge them together, remove duplicates.',
    analogy: 'You have two playlists — one with rock songs, one with jazz songs. The union is one big playlist with ALL the songs from both lists, no repeats.',
    detail: (
      <p>Union is the most generous operation — it says "include anything from either side." The result is always at least as large as either original set.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="A \cup B = \{x : x \in A \text{ or } x \in B\}" /></p>
        <p>If <KaTeXRenderer math="A = \{1,2,3\}" /> and <KaTeXRenderer math="B = \{3,4,5\}" />, then <KaTeXRenderer math="A \cup B = \{1,2,3,4,5\}" /></p>
      </div>
    ),
    insight: 'Union grows or stays the same size — it never shrinks.',
  },
  {
    id: 'intersection',
    title: 'Intersection (A ∩ B)',
    simple: 'The intersection of two sets is only the elements that appear in BOTH sets. It finds the overlap.',
    analogy: 'Two friend circles. The intersection is the friends you have in common — people who are in BOTH circles.',
    detail: (
      <p>Intersection is the most restrictive operation — it says "only include what exists on both sides." If the sets share nothing, the intersection is empty.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="A \cap B = \{x : x \in A \text{ and } x \in B\}" /></p>
        <p>If <KaTeXRenderer math="A = \{1,2,3\}" /> and <KaTeXRenderer math="B = \{3,4,5\}" />, then <KaTeXRenderer math="A \cap B = \{3\}" /></p>
      </div>
    ),
    insight: 'When two sets have no overlap, their intersection is the empty set — they are called disjoint.',
  },
  {
    id: 'difference',
    title: 'Difference (A \\ B)',
    simple: 'The difference is what\'s left in A after removing everything that also appears in B. "A minus B."',
    analogy: 'You have a grocery list with 10 items. You already bought 3. The difference is the 7 items still left to buy.',
    detail: (
      <p>Difference is directional — A \\ B and B \\ A are usually different. It strips away the overlap from one side.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="A \setminus B = \{x : x \in A \text{ and } x \notin B\}" /></p>
        <p>If <KaTeXRenderer math="A = \{1,2,3\}" /> and <KaTeXRenderer math="B = \{3,4,5\}" />, then <KaTeXRenderer math="A \setminus B = \{1,2\}" /></p>
      </div>
    ),
    insight: 'A \\ B is the same as A ∩ B\' (A intersected with B\'s complement).',
  },
  {
    id: 'power-set',
    title: 'Power Set',
    simple: 'The power set is the set of ALL possible subsets of a given set — including the empty set and the set itself.',
    analogy: 'If you have 3 different outfits, the power set is every possible combination you could wear: nothing, just shirt, just pants, shirt+pants, etc. Every possible combination.',
    detail: (
      <p>A set with n elements has 2ⁿ subsets. This grows exponentially — a set with just 10 elements has 1,024 subsets. That\'s why the power set gets big fast.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="\mathcal{P}(A)" /> = power set of A</p>
        <p>If <KaTeXRenderer math="A = \{1,2\}" />, then <KaTeXRenderer math="\mathcal{P}(A) = \{\emptyset, \{1\}, \{2\}, \{1,2\}\}" /></p>
        <p>Size: <KaTeXRenderer math="|\mathcal{P}(A)| = 2^{|A|}" /></p>
      </div>
    ),
    insight: 'The power set is always larger than the original set. This is a fundamental fact in mathematics — you can always make something bigger by collecting all its parts.',
  },
  {
    id: 'cartesian-product',
    title: 'Cartesian Product',
    simple: 'The Cartesian product pairs every element of A with every element of B, creating ordered pairs. It builds a grid.',
    analogy: 'A restaurant menu has 3 mains and 2 desserts. The Cartesian product is every possible main-dessert combination. 3 × 2 = 6 combinations.',
    detail: (
      <p>Order matters in pairs — (1, 2) is different from (2, 1). The Cartesian product is the foundation for coordinate systems and databases (every row is a pairing of column values).</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="A \times B = \{(a, b) : a \in A \text{ and } b \in B\}" /></p>
        <p>If <KaTeXRenderer math="A = \{1,2\}" /> and <KaTeXRenderer math="B = \{x,y\}" />, then <KaTeXRenderer math="A \times B = \{(1,x),(1,y),(2,x),(2,y)\}" /></p>
        <p>Size: <KaTeXRenderer math="|A \times B| = |A| \times |B|" /></p>
      </div>
    ),
    insight: 'The Cartesian product is NOT commutative — A × B ≠ B × A in general, because order in pairs matters.',
  },
]
