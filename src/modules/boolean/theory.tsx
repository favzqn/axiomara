import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const booleanTheory: TheoryTopic[] = [
  {
    id: 'bool-what',
    title: 'What is Boolean Algebra?',
    simple: 'Boolean algebra is a system where everything is either true (1) or false (0), and you combine values using AND, OR, and NOT. It\'s the math behind digital circuits and computer logic.',
    analogy: 'Imagine a world with only light switches. Every switch is either ON (1) or OFF (0). Boolean algebra is the set of rules for combining switches to build useful things — like a doorbell circuit or a computer processor.',
    detail: (
      <p>Unlike regular algebra where x can be any number, Boolean variables can only be 0 or 1. This simplicity makes it the foundation of all digital computing — every app, website, and algorithm ultimately runs on Boolean logic at the hardware level.</p>
    ),
    notation: (
      <div className="space-y-1">
        <p>Variables: <KaTeXRenderer math="A, B, C, D \in \{0, 1\}" /></p>
        <p>Operations: AND (·), OR (+), NOT (\' or overline)</p>
        <p><KaTeXRenderer math="A \cdot B" /> or <KaTeXRenderer math="AB" /> — AND (product)</p>
        <p><KaTeXRenderer math="A + B" /> — OR (sum)</p>
        <p><KaTeXRenderer math="\overline{A}" /> or <KaTeXRenderer math="A'" /> — NOT (complement)</p>
      </div>
    ),
    insight: 'Boolean algebra looks like regular algebra, but the rules are different. There\'s no carry-over between operations, and the set of possible values is tiny — just 0 and 1.',
  },
  {
    id: 'bool-operations',
    title: 'The Three Operations',
    simple: 'AND multiplies: 1·1=1, anything else is 0. OR adds (capped at 1): 0+0=0, 1+anything=1. NOT flips: 0 becomes 1, 1 becomes 0.',
    analogy: 'AND = multiplication (both must be 1). OR = addition (at least one is 1). NOT = flipping a coin. These three tools build everything in digital logic.',
    detail: (
      <div className="space-y-2">
        <p><strong>Truth tables:</strong></p>
        <table className="text-xs font-mono">
          <thead><tr><td className="pr-4 font-semibold">A B</td><td className="pr-4">A·B</td><td className="pr-4">A+B</td><td>A'</td></tr></thead>
          <tbody>
            <tr><td className="pr-4">0 0</td><td className="pr-4">0</td><td className="pr-4">0</td><td>1</td></tr>
            <tr><td className="pr-4">0 1</td><td className="pr-4">0</td><td className="pr-4">1</td><td>1</td></tr>
            <tr><td className="pr-4">1 0</td><td className="pr-4">0</td><td className="pr-4">1</td><td>0</td></tr>
            <tr><td className="pr-4">1 1</td><td className="pr-4">1</td><td className="pr-4">1</td><td>0</td></tr>
          </tbody>
        </table>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="A + A = A" /> (idempotent — OR with yourself changes nothing)</p>
        <p><KaTeXRenderer math="A \cdot A = A" /> (idempotent — AND with yourself changes nothing)</p>
        <p><KaTeXRenderer math="A + A' = 1" /> (complement — something OR its opposite is always true)</p>
        <p><KaTeXRenderer math="A \cdot A' = 0" /> (complement — something AND its opposite is always false)</p>
      </div>
    ),
    insight: 'AND and OR are symmetric: A + B = B + A and A · B = B · A. Order doesn\'t matter.',
  },
  {
    id: 'bool-laws',
    title: 'Boolean Laws',
    simple: 'Just like regular algebra has rules (like x + 0 = x), Boolean algebra has its own set of laws that let you transform expressions while preserving their meaning.',
    analogy: 'These are the "grammar rules" of Boolean algebra. Just as "I eat apples" and "Apples are eaten by me" mean the same thing in English, these laws let you rewrite expressions in equivalent forms.',
    detail: (
      <div className="space-y-2">
        <p><strong>Identity:</strong> <KaTeXRenderer math="A + 0 = A" />, <KaTeXRenderer math="A \cdot 1 = A" /> — adding 0 or multiplying by 1 doesn\'t change anything.</p>
        <p><strong>Null:</strong> <KaTeXRenderer math="A + 1 = 1" />, <KaTeXRenderer math="A \cdot 0 = 0" /> — OR with 1 or AND with 0 forces the result.</p>
        <p><strong>Distributive:</strong> <KaTeXRenderer math="A(B + C) = AB + AC" /> — AND distributes over OR.</p>
        <p><strong>Absorption:</strong> <KaTeXRenderer math="A + AB = A" /> — if A is true, the extra AB doesn\'t matter.</p>
      </div>
    ),
    insight: 'In Boolean algebra, AND distributes over OR, but OR also distributes over AND. This is different from regular algebra where only multiplication distributes over addition.',
  },
  {
    id: 'demorgans',
    title: 'De Morgan\'s Laws',
    simple: 'When you negate a compound expression, the negation passes through and flips the operator. NOT of an AND becomes OR of NOTs. NOT of an OR becomes AND of NOTs.',
    analogy: 'Think of it like translating "not both A and B" — that means "either not A or not B." Similarly, "not either A or B" means "not A and not B." Negation distributes but reverses the connector.',
    detail: (
      <div className="space-y-2">
        <p>De Morgan\'s Laws are the most powerful simplification tool in Boolean algebra:</p>
        <p>1. <KaTeXRenderer math="\overline{AB} = \overline{A} + \overline{B}" /> — NOT of AND = OR of NOTs</p>
        <p>2. <KaTeXRenderer math="\overline{A+B} = \overline{A} \cdot \overline{B}" /> — NOT of OR = AND of NOTs</p>
        <p>You can verify with truth tables: both sides always produce the same result.</p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p><KaTeXRenderer math="\overline{A \cdot B} = \overline{A} + \overline{B}" /></p>
        <p><KaTeXRenderer math="\overline{A + B} = \overline{A} \cdot \overline{B}" /></p>
      </div>
    ),
    insight: 'De Morgan\'s Laws let you convert between AND-centric and OR-centric forms. This is essential for circuit simplification — you can replace one type of gate with another.',
  },
  {
    id: 'simplification',
    title: 'Expression Simplification',
    simple: 'Simplifying a Boolean expression means rewriting it with fewer terms and operators while keeping the same truth table. Fewer terms = simpler circuit = cheaper hardware.',
    analogy: 'Like editing a long recipe down to its essentials. If the recipe says "add salt, then add salt again, then add pepper," you can simplify to "add salt and pepper." Same result, fewer steps.',
    detail: (
      <div className="space-y-2">
        <p>Common simplification techniques:</p>
        <p><strong>Absorption:</strong> <KaTeXRenderer math="A + AB = A" /> — the AB term is redundant.</p>
        <p><strong>Consensus:</strong> <KaTeXRenderer math="AB + \overline{A}C + BC = AB + \overline{A}C" /> — the consensus term BC is redundant.</p>
        <p>Every simplification step must preserve the original truth table. You can verify by checking that the new expression matches the old one for all input combinations.</p>
      </div>
    ),
    insight: 'Simplification isn\'t just math — it directly translates to hardware savings. In a chip with millions of gates, each simplified gate saves silicon, power, and cost.',
  },
  {
    id: 'kmaps',
    title: 'Karnaugh Maps',
    simple: 'A Karnaugh map (K-map) is a visual grid that arranges truth table values so that patterns of 1s become obvious groups. Grouping adjacent 1s reveals which terms can be eliminated.',
    analogy: 'Like a visual puzzle. Imagine a crossword grid where you color cells that satisfy your condition. You look for rectangles of colored cells — the bigger the rectangle, the more you can simplify.',
    detail: (
      <div className="space-y-2">
        <p><strong>How it works:</strong></p>
        <p>1. Place the truth table values in the grid (using Gray code ordering).</p>
        <p>2. Find groups of 1, 2, 4, or 8 adjacent cells (power of 2).</p>
        <p>3. Each group corresponds to a term. Variables that change within the group are eliminated.</p>
        <p>4. The remaining variables form the simplified expression.</p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p>For 3 variables <KaTeXRenderer math="A, B, C" />, the K-map has <KaTeXRenderer math="2^3 = 8" /> cells.</p>
        <p>Gray code ordering: <KaTeXRenderer math="00, 01, 11, 10" /> — each row differs by exactly one bit.</p>
        <p>Groups of 2 eliminate 1 variable. Groups of 4 eliminate 2. Groups of 8 eliminate 3.</p>
      </div>
    ),
    insight: 'K-maps work because adjacent cells in Gray code differ by one variable. This means when you group them, that variable cancels out — it doesn\'t matter if it\'s 0 or 1.',
  },
  {
    id: 'circuits',
    title: 'Logic Circuits',
    simple: 'Every Boolean expression can be physically built using logic gates — tiny switches that perform AND, OR, and NOT. These gates are the building blocks of every computer chip.',
    analogy: 'Like LEGO blocks. AND, OR, and NOT are three basic block shapes. By combining them in different ways, you can build anything — a calculator, a game, a whole operating system.',
    detail: (
      <div className="space-y-2">
        <p><strong>AND gate:</strong> Output is 1 only when both inputs are 1.</p>
        <p><strong>OR gate:</strong> Output is 1 when at least one input is 1.</p>
        <p><strong>NOT gate:</strong> Output is the opposite of the input.</p>
        <p>Simpler Boolean expressions → fewer gates → cheaper, faster, more energy-efficient circuits.</p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <p>Expression <KaTeXRenderer math="AB + C" /> becomes:</p>
        <p>1 AND gate (inputs A, B) → feeds into OR gate along with input C</p>
      </div>
    ),
    insight: 'The Boolean expressions you simplify aren\'t abstract — they directly become physical circuits. Every operation in your code eventually becomes AND/OR/NOT gates in silicon.',
  },
]
