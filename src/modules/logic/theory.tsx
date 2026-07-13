import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const logicTheory: TheoryTopic[] = [
  {
    id: 'propositions',
    title: 'What is a Proposition?',
    simple: 'A proposition is a statement that is either true or false — never both, never neither. It has a definite truth value.',
    analogy: 'Think of a light switch. It\'s either ON or OFF — there\'s no in-between. A proposition is like a light switch for statements: "The sky is blue" (ON / true), "2 + 2 = 5" (OFF / false).',
    detail: (
      <div className="space-y-2">
        <p><strong>Propositions:</strong> "It is raining", "5 &gt; 3", "Cats are mammals" — all have a clear true/false answer.</p>
        <p><strong>Not propositions:</strong> "Is it raining?" (question), "Close the door" (command), "x + 1 = 5" (depends on x) — these don\'t have fixed truth values.</p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p>We name propositions with capital letters: P, Q, R, S</p>
        <p><KaTeXRenderer math="P" /> could stand for "It is raining"</p>
        <p><KaTeXRenderer math="Q" /> could stand for "I carry an umbrella"</p>
      </div>
    ),
    insight: 'The foundation of logic is that complex reasoning is built from simple true/false statements combined with operators.',
  },
  {
    id: 'and',
    title: 'AND (∧) — Conjunction',
    simple: 'AND is only true when BOTH parts are true. One false part makes the whole thing false.',
    analogy: 'To unlock a door with two locks, you need BOTH keys. Having only one key doesn\'t open the door. AND requires both conditions to be satisfied.',
    detail: (
      <p>AND connects two propositions and demands both be true. It\'s the strictest logical connector — it shrinks the set of conditions where the result is true.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="P \land Q" /> is true only when P = true AND Q = true</p>
        <p>Truth table: T ∧ T = T, T ∧ F = F, F ∧ T = F, F ∧ F = F</p>
      </div>
    ),
    insight: 'AND is like multiplication: 1 × 1 = 1, anything with 0 becomes 0. If any factor is false, the product is false.',
  },
  {
    id: 'or',
    title: 'OR (∨) — Disjunction',
    simple: 'OR is true when AT LEAST ONE part is true. Both can be true, or just one. It\'s only false when both are false.',
    analogy: 'A discount applies if you\'re a student OR a senior citizen. Either condition gets you the discount. Both being true also works — you\'re not excluded for having both.',
    detail: (
      <p>This is "inclusive or" — the mathematical version. It\'s the permissive connector: it\'s hard to make an OR statement false, because you only need one true part.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="P \lor Q" /> is false only when P = false AND Q = false</p>
        <p>Truth table: T ∨ T = T, T ∨ F = T, F ∨ T = T, F ∨ F = F</p>
      </div>
    ),
    insight: 'OR is like addition: 0 + 0 = 0, anything with 1 becomes 1 (in boolean). If any term is true, the sum is true.',
  },
  {
    id: 'not',
    title: 'NOT (¬) — Negation',
    simple: 'NOT flips the truth value. True becomes false, false becomes true. It\'s a simple inversion.',
    analogy: 'A light switch: if the light is ON, NOT means OFF. If it\'s raining (true), NOT raining (false). It\'s the simplest operator — one input, flipped output.',
    detail: (
      <p>NOT is the only unary logical operator — it works on a single proposition. Double negation brings you back: NOT (NOT P) = P.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="\neg P" /> means "not P"</p>
        <p><KaTeXRenderer math="\neg \text{T} = \text{F}" />, <KaTeXRenderer math="\neg \text{F} = \text{T}" /></p>
        <p>Double negation: <KaTeXRenderer math="\neg(\neg P) \equiv P" /></p>
      </div>
    ),
    insight: 'NOT is powerful because it lets you express contradictions and complementary conditions — it\'s how we say "everything except this."',
  },
  {
    id: 'implies',
    title: 'Implication (→)',
    simple: 'P → Q means "if P then Q." It\'s only false when P is true but Q is false — a promise that was broken.',
    analogy: 'A parent says: "If you finish homework, you can play games." This promise is kept (true) in every case EXCEPT when homework IS done but games are NOT allowed. The promise is only broken when the condition is met but the result doesn\'t follow.',
    detail: (
      <div className="space-y-2">
        <p>The tricky cases: if the hypothesis (P) is false, the implication is <strong>vacuously true</strong> regardless of Q. "If pigs fly, I\'ll give you a million dollars" — pigs don\'t fly, so the promise is technically never broken.</p>
        <p>This is why P → Q is logically equivalent to ¬P ∨ Q: either P is false (vacuously true) or Q is true (promise kept).</p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="P \rightarrow Q" /> means "if P, then Q"</p>
        <p>Only false case: T → F = F</p>
        <p>Equivalent to: <KaTeXRenderer math="P \rightarrow Q \equiv \neg P \lor Q" /></p>
      </div>
    ),
    insight: 'Implication is the backbone of mathematical proof. Every theorem is an implication: "if conditions hold, then result follows."',
  },
  {
    id: 'biconditional',
    title: 'Biconditional (↔)',
    simple: 'P ↔ Q means "P if and only if Q." Both have the same truth value — they\'re tied together.',
    analogy: 'Two light switches controlling the same light. The light is on only when both switches match (both up or both down). They must agree.',
    detail: (
      <p>Biconditional is the combination of two implications: P → Q AND Q → P. It\'s saying the two statements are equivalent — whenever one is true, so is the other.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="P \leftrightarrow Q" /> is true when P and Q have the same truth value</p>
        <p>Equivalent to: <KaTeXRenderer math="(P \rightarrow Q) \land (Q \rightarrow P)" /></p>
      </div>
    ),
    insight: 'Biconditionals define equivalences. In math, "A if and only if B" is the strongest connection — it means A and B are two ways of saying the same thing.',
  },
  {
    id: 'truth-tables',
    title: 'Truth Tables',
    simple: 'A truth table lists every possible combination of true/false values and shows the result. It\'s the complete picture of how an expression behaves.',
    analogy: 'Like testing every recipe variation. If you have 2 ingredients (each can be present or absent), you test all 4 combinations and record what dish you get each time.',
    detail: (
      <div className="space-y-2">
        <p>For n variables, there are 2ⁿ rows in the truth table. With 2 variables: 4 rows. With 3: 8 rows. With 4: 16 rows.</p>
        <p>Truth tables are exhaustive — they leave nothing to chance. They show exactly when an expression is true and when it\'s false.</p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p>For <KaTeXRenderer math="P \rightarrow Q" />:</p>
        <table className="text-xs font-mono mt-1">
          <tbody>
            <tr><td className="pr-3">P=T, Q=T</td><td className="text-accent font-bold">→ T</td></tr>
            <tr><td className="pr-3">P=T, Q=F</td><td className="text-destructive font-bold">→ F</td></tr>
            <tr><td className="pr-3">P=F, Q=T</td><td className="text-accent font-bold">→ T</td></tr>
            <tr><td className="pr-3">P=F, Q=F</td><td className="text-accent font-bold">→ T</td></tr>
          </tbody>
        </table>
      </div>
    ),
    insight: 'Two expressions are logically equivalent if and only if their truth tables produce identical results in every row.',
  },
  {
    id: 'logical-equivalence',
    title: 'Logical Equivalence',
    simple: 'Two expressions are logically equivalent if they produce the same result for every possible input. Different-looking statements, same meaning.',
    analogy: '"All roads lead to Rome" and "Every path reaches Rome" — different words, identical meaning. Equivalent expressions are the same truth, wearing different clothes.',
    detail: (
      <div className="space-y-2">
        <p>Common equivalences are tools for simplifying logic:</p>
        <p><strong>De Morgan\'s Laws:</strong> Negation distributes but flips AND↔OR.</p>
        <p><strong>Contrapositive:</strong> P → Q is the same as ¬Q → ¬P. (If it rains, the ground is wet ≡ If the ground is not wet, it didn\'t rain.)</p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p>De Morgan: <KaTeXRenderer math="\neg(P \land Q) \equiv \neg P \lor \neg Q" /></p>
        <p>De Morgan: <KaTeXRenderer math="\neg(P \lor Q) \equiv \neg P \land \neg Q" /></p>
        <p>Contrapositive: <KaTeXRenderer math="(P \rightarrow Q) \equiv (\neg Q \rightarrow \neg P)" /></p>
      </div>
    ),
    insight: 'Equivalence is the engine of simplification. Every step in a proof is replacing one expression with an equivalent one — same truth, simpler form.',
  },
]
