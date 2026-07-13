import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const relationsTheory: TheoryTopic[] = [
  {
    id: 'what-is-a-relation',
    title: 'What is a Relation?',
    simple: 'A relation connects elements from one set to elements of another (or the same) set. It tells you which pairs go together. Every relation is a collection of ordered pairs.',
    analogy: 'Family relations are exactly this: "parent of" connects people. Alice is a parent of Bob, so (Alice, Bob) is a pair in the "parent of" relation. A relation is just a list of these connections.',
    detail: (
      <p>Formally, a relation R from set A to set B is a subset of the Cartesian product <KaTeXRenderer math="A \times B" />. If <KaTeXRenderer math="(a, b) \in R" />, we say "a is related to b under R" and write <KaTeXRenderer math="a\,R\,b" />. A relation on a set A is a subset of <KaTeXRenderer math="A \times A" /> — elements of A connected to other elements of A.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="R \subseteq A \times B" /></p>
        <p>If <KaTeXRenderer math="A = \{1, 2, 3\}" />, then <KaTeXRenderer math="R = \{(1,2), (2,3)\}" /> is a relation on A.</p>
        <p><KaTeXRenderer math="1\,R\,2" /> means <KaTeXRenderer math="(1,2) \in R" /></p>
      </div>
    ),
    insight: 'Database tables are relations — each row is an ordered pair (or tuple) connecting entity attributes. Edgar Codd\'s relational model (1970) formalized this, making it the backbone of SQL databases.',
  },
  {
    id: 'representations',
    title: 'Representations: Sets, Matrix, Directed Graph',
    simple: 'A relation can be shown three ways: as a set of ordered pairs, as a binary matrix, or as a directed graph (arrows between nodes).',
    analogy: 'Think of a social network. The set representation is a list of friend connections. The matrix is a spreadsheet saying "1 = friends, 0 = not." The graph is the actual diagram with dots and arrows.',
    detail: (
      <div className="space-y-2">
        <p><strong>Set notation:</strong> List the pairs explicitly. <KaTeXRenderer math="R = \{(1,2), (2,3), (3,1)\}" /></p>
        <p><strong>Relation matrix:</strong> An <KaTeXRenderer math="n \times n" /> binary matrix where entry <KaTeXRenderer math="m_{ij} = 1" /> means <KaTeXRenderer math="(a_i, a_j) \in R" />. Diagonal entries test reflexivity.</p>
        <p><strong>Directed graph:</strong> Nodes are elements, arrows are pairs. A self-loop at node a means <KaTeXRenderer math="(a,a) \in R" />. Arrows show the relation visually.</p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p>Matrix: <KaTeXRenderer math="M_R = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}" /> for <KaTeXRenderer math="R = \{(1,2),(2,3),(3,1)\}" /></p>
        <p>The matrix lets you read off properties mechanically — no thinking required.</p>
      </div>
    ),
    insight: 'The matrix representation connects relation theory to linear algebra. Boolean matrix multiplication of M_R with itself tells you about transitivity — this is the algebraic backbone of graph reachability.',
  },
  {
    id: 'reflexive',
    title: 'Reflexive',
    simple: 'A relation is reflexive if every element is related to itself. Every node has a self-loop.',
    analogy: 'On social media, "follows yourself" — you always follow your own profile. In a "knows" relation, everyone knows themselves. Reflexivity means no element is excluded from the self-connection.',
    detail: (
      <p>Formally, R is reflexive on set A if <KaTeXRenderer math="\forall a \in A,\; (a,a) \in R" />. In the matrix, this means every diagonal entry is 1. If even one diagonal entry is 0, reflexivity fails.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Reflexive: <KaTeXRenderer math="\forall a \in A,\; a\,R\,a" /></p>
        <p>Matrix check: <KaTeXRenderer math="m_{ii} = 1 \text{ for all } i" /></p>
      </div>
    ),
    insight: 'Reflexivity is the simplest property to check — just scan the diagonal. In database terms, a reflexivity constraint ensures every record has a relationship to itself, useful for audit trails.',
  },
  {
    id: 'symmetric',
    title: 'Symmetric',
    simple: 'A relation is symmetric if whenever a is related to b, then b is also related to a. Relationships go both ways.',
    analogy: 'Friendship on Facebook — if Alice is your friend, you are Alice\'s friend. It goes both ways. Compare with "follows" on Twitter — you can follow someone without them following back, making it asymmetric.',
    detail: (
      <p>Formally, R is symmetric if <KaTeXRenderer math="\forall a, b \in A,\; (a,b) \in R \implies (b,a) \in R" />. In the matrix, this means <KaTeXRenderer math="M = M^T" /> — the matrix equals its transpose.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Symmetric: <KaTeXRenderer math="(a,b) \in R \implies (b,a) \in R" /></p>
        <p>Matrix check: <KaTeXRenderer math="m_{ij} = m_{ji} \text{ for all } i, j" /></p>
      </div>
    ),
    insight: 'Symmetric relations partition into pairs and self-loops. In social network analysis, symmetric relations model mutual trust, while asymmetric ones model influence or authority.',
  },
  {
    id: 'antisymmetric',
    title: 'Antisymmetric',
    simple: 'A relation is antisymmetric if whenever a is related to b and b is related to a, then a and b must be the same element. No two distinct elements point at each other.',
    analogy: 'The "parent of" relation. If Alice is Bob\'s parent, Bob cannot be Alice\'s parent — you can\'t have mutual parenthood. Hierarchy enforces one-way flow.',
    detail: (
      <p>Formally, R is antisymmetric if <KaTeXRenderer math="(a,b) \in R \text{ and } (b,a) \in R \implies a = b" />. In the matrix, no off-diagonal pair of mirror cells can both be 1.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Antisymmetric: <KaTeXRenderer math="(a,b) \in R \land (b,a) \in R \implies a = b" /></p>
        <p>Matrix check: <KaTeXRenderer math="m_{ij} = 1 \text{ and } i \neq j \implies m_{ji} = 0" /></p>
      </div>
    ),
    insight: 'Antisymmetric relations forbid cycles among distinct elements — this is exactly what makes partial orders work. In lattice theory, antisymmetry ensures that meets and joins are well-defined.',
  },
  {
    id: 'transitive',
    title: 'Transitive',
    simple: 'A relation is transitive if whenever a relates to b and b relates to c, then a must also relate to c. Connections chain through.',
    analogy: 'Ancestor of: if your mother is your grandparent\'s child, then you are your grandparent\'s grandchild. The chain holds. In math, "greater than": if 5 > 3 and 3 > 1, then 5 > 1.',
    detail: (
      <p>Formally, R is transitive if <KaTeXRenderer math="(a,b) \in R \land (b,c) \in R \implies (a,c) \in R" />. In the matrix, if we compute <KaTeXRenderer math="M \cdot M" /> (boolean multiplication), the result must be a subset of M.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Transitive: <KaTeXRenderer math="(a,b) \in R \land (b,c) \in R \implies (a,c) \in R" /></p>
        <p>Matrix check: <KaTeXRenderer math="M^2 \subseteq M" /> (boolean product)</p>
      </div>
    ),
    insight: 'Transitivity is the hardest property to verify — it requires checking all triples. In database queries, transitive closure is essential for recursive queries like finding all ancestors in a genealogy table.',
  },
  {
    id: 'equivalence-relations',
    title: 'Equivalence Relations',
    simple: 'An equivalence relation is reflexive, symmetric, AND transitive all at once. It groups elements into "equivalence classes" — clusters of elements that are all related to each other.',
    analogy: 'Modular arithmetic: 17 and 5 are equivalent modulo 12 because they leave the same remainder. Height classes: "same height" groups people into equivalence classes. Everyone in a class is the same height as everyone else in that class.',
    detail: (
      <p>An equivalence relation partitions a set into disjoint subsets called equivalence classes. Each class contains all elements that are related to each other. The equivalence class of a is <KaTeXRenderer math="[a] = \{x \in A : (a,x) \in R\}" />.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Equivalence relation: <KaTeXRenderer math="R \text{ is reflexive} \land \text{symmetric} \land \text{transitive}" /></p>
        <p>Equivalence class: <KaTeXRenderer math="[a]_R = \{x \in A : x\,R\,a\}" /></p>
        <p>Partition: <KaTeXRenderer math="A = [a_1] \cup [a_2] \cup \cdots \cup [a_k]" /> with <KaTeXRenderer math="[a_i] \cap [a_j] = \emptyset" /> for <KaTeXRenderer math="i \neq j" /></p>
      </div>
    ),
    insight: 'Equivalence relations are how mathematicians formalize "sameness." Group theory, topology, and algebra all begin with an equivalence relation that quotients a structure into something simpler. In databases, equivalence classes map to GROUP BY operations.',
  },
  {
    id: 'partial-orders',
    title: 'Partial Orders',
    simple: 'A partial order is reflexive, antisymmetric, AND transitive. It defines a hierarchy where some pairs are comparable but not necessarily all.',
    analogy: 'Task scheduling: some tasks must come before others (prerequisites), but independent tasks can happen in any order. Set inclusion: {1,2} ⊆ {1,2,3}, but {1,3} and {2} are incomparable.',
    detail: (
      <p>In a partial order, some elements are comparable (one is "less than" the other) and some are not. If every pair is comparable, it becomes a total order (like regular ≤ on real numbers). The poset <KaTeXRenderer math="(A, \leq)" /> has a rich structure including chains, antichains, and bounds.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Partial order: <KaTeXRenderer math="R \text{ is reflexive} \land \text{antisymmetric} \land \text{transitive}" /></p>
        <p>Written as <KaTeXRenderer math="(A, \preceq)" /> where <KaTeXRenderer math="a \preceq b" /> means a comes before b</p>
        <p>Total order (every pair comparable): <KaTeXRenderer math="\forall a, b \in A: a \preceq b \text{ or } b \preceq a" /></p>
      </div>
    ),
    insight: 'Posets form lattices when every pair of elements has a supremum (least upper bound) and infimum (greatest lower bound). Lattice theory underpins type theory in programming languages, digital logic design, and formal concept analysis.',
  },
  {
    id: 'composition',
    title: 'Composition of Relations',
    simple: 'Composing two relations R and S means chaining them: if a relates to b via R, and b relates to c via S, then a relates to c via the composition S ∘ R.',
    analogy: '"Friend of a friend" on Facebook: Alice → Bob (friends) and Bob → Carol (friends), so Alice → Carol is a "friend of a friend" connection. The composed relation captures indirect connections.',
    detail: (
      <p>The composition <KaTeXRenderer math="S \circ R" /> contains all pairs <KaTeXRenderer math="(a,c)" /> where there exists some b such that <KaTeXRenderer math="(a,b) \in R" /> and <KaTeXRenderer math="(b,c) \in S" />. In matrix terms, <KaTeXRenderer math="M_{S \circ R} = M_R \odot M_S" /> (boolean matrix multiplication).</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="(S \circ R) = \{(a,c) : \exists b,\; (a,b) \in R \land (b,c) \in S\}" /></p>
        <p>Matrix: <KaTeXRenderer math="M_{S \circ R} = M_R \odot M_S" /></p>
      </div>
    ),
    insight: 'Composition is the basis of transitive closure: R⁺ = R ∪ R² ∪ R³ ∪ ···. This is how web crawlers find all pages reachable from a start page, and how compilers resolve symbol references through nested scopes.',
  },
  {
    id: 'inverse-relations',
    title: 'Inverse Relations',
    simple: 'The inverse of a relation R, written R⁻¹, flips every pair. If (a,b) is in R, then (b,a) is in R⁻¹.',
    analogy: '"Is prerequisite for" vs "requires." If Math 101 is a prerequisite for Math 102, then Math 102 requires Math 101. The same connection, reversed direction. One is the inverse of the other.',
    detail: (
      <p>The inverse relation reverses the direction of every connection. If R connects students to courses they enrolled in, R⁻¹ connects courses to students enrolled in them. <KaTeXRenderer math="(R^{-1})^{-1} = R" /> — inverting twice gives you back the original.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="R^{-1} = \{(b,a) : (a,b) \in R\}" /></p>
        <p>Inverse of inverse: <KaTeXRenderer math="(R^{-1})^{-1} = R" /></p>
        <p>Domain of R = Range of R⁻¹; Range of R = Domain of R⁻¹</p>
      </div>
    ),
    insight: 'In relational algebra (the math behind SQL), the inverse corresponds to the transpose of a table — flipping rows and columns. Codd\'s relational model uses this symmetry to optimize query plans: JOIN, PROJECT, and SELECT all manipulate relation inverses.',
  },
]
