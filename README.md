# Axiomara

Interactive Discrete Mathematics Simulator — a virtual math laboratory where abstract concepts become interactive experiences.

**[Live Demo](https://fauzanse.github.io/axiomara)**

## Modules

| Module | Topics | Features |
|--------|--------|----------|
| **Set Theory** | Union, intersection, difference, complement, power set, Cartesian product | D3 Venn diagrams, inline set editor, KaTeX notation |
| **Logic** | Propositions, AND/OR/NOT/XOR/IMPLIES/BICONDITIONAL, truth tables | Recursive descent parser, AST expression tree (D3), step-by-step evaluator |
| **Boolean Algebra** | Simplification, De Morgan's, Karnaugh maps, logic circuits | D3 K-Map with group highlighting, rule-based simplifier, AST-to-circuit renderer |
| **Combinatorics** | Permutations, combinations, multiset, stars and bars, binomial theorem | Interactive Pascal's triangle (D3), step-by-step calculator, animated enumerator |
| **Relations** | Reflexive, symmetric, antisymmetric, transitive, equivalence, partial order | Relation matrix (D3), directed graph (D3 force/circular), composition and inverse |
| **Functions** | Injective, surjective, bijective, composition, inverse | D3 mapping diagram with animated arrows, property checker |
| **Induction** | Simple, strong, extended induction, base case verification | Step-by-step proof viewer, D3 domino chain animation |
| **Pigeonhole** | Basic and generalized principle, applications | D3 container visualizer, problem generator, classic examples |
| **Inclusion-Exclusion** | Two-set and three-set formula, derangements, divisibility counting | D3 Venn diagram with cardinality, derangement calculator |
| **Recurrence Relations** | Characteristic equation, Fibonacci, Tower of Hanoi | D3 Tower of Hanoi solver, recurrence solver, sequence display |
| **Graph Algorithms** | Dijkstra, Prim, Kruskal, BFS, DFS | D3 force-directed graph editor, step-by-step algorithm visualizer with distance table |

## Tech Stack

- **Framework:** React 19 + TypeScript 6
- **Build:** Vite 8
- **Styling:** Tailwind CSS 4
- **State:** Zustand 5
- **Visualization:** D3.js 7
- **Math:** KaTeX 0.17
- **UI:** Radix UI primitives (shadcn/ui pattern)
- **PWA:** vite-plugin-pwa (offline support, installable)
- **Tests:** Vitest (132 unit) + Playwright (69 E2E)

## Getting Started

```bash
npm install
npm run dev
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:watch` | Unit tests in watch mode |
| `npx playwright test` | Run E2E tests (Playwright) |
| `npm run lint` | Lint with Oxlint |

## Project Structure

```
src/
├── app/
│   ├── components/     # Layout, Sidebar, ThemeToggle, ErrorBoundary, etc.
│   └── pages/          # Route-level page components (lazy loaded)
├── components/ui/      # Shared UI primitives (shadcn pattern)
├── lib/                # Utilities (cn helper)
├── stores/             # Global Zustand stores (theme)
└── modules/            # Feature modules (11 total)
    ├── sets/           # types → engine → store → theory → components/
    ├── logic/          # parser → evaluator → store → theory → components/
    ├── boolean/        # simplifier → kmap → store → theory → components/
    ├── combinatorics/  # engine → store → theory → components/
    ├── relations/      # engine → store → theory → components/
    ├── functions/      # engine → store → theory → components/
    ├── induction/      # engine → store → theory → components/
    ├── pigeonhole/     # engine → store → theory → components/
    ├── inclusion-exclusion/
    ├── recurrence/     # engine → store → theory → components/
    └── graph-algorithms/
```

Each module follows the same pattern: pure computation in `engine.ts`, reactive state in `store.ts`, Feynman-style theory in `theory.tsx`, and interactive visualizations in `components/`.

## Course Alignment

Built as a companion tool for university Discrete Mathematics courses. Theory content follows the Feynman technique — simple explanations, everyday analogies, formal notation, and key insights. Each topic includes real-world applications and references to mathematicians (Pascal, Euler, Cantor, Ramanujan, Erdős).

## License

MIT
