import { Link } from 'react-router-dom'
import { Shapes, Binary, Sigma, Shuffle, Network, ArrowRightLeft, GitBranch, Target, Layers, Repeat, Route } from 'lucide-react'

const modules = [
  {
    to: '/sets',
    icon: Shapes,
    title: 'Set Theory',
    description: 'Create sets, visualize relationships with Venn diagrams, and perform operations like union, intersection, and power sets.',
  },
  {
    to: '/logic',
    icon: Binary,
    title: 'Logic',
    description: 'Build logical expressions, generate truth tables, and visualize expression trees with step-by-step evaluation.',
  },
  {
    to: '/boolean',
    icon: Sigma,
    title: 'Boolean Algebra',
    description: 'Simplify Boolean expressions, explore Karnaugh maps, and visualize logic circuits.',
  },
  {
    to: '/combinatorics',
    icon: Shuffle,
    title: 'Combinatorics',
    description: 'Counting principles, permutations, combinations, binomial theorem, and Pascal\'s triangle.',
  },
  {
    to: '/relations',
    icon: Network,
    title: 'Relations',
    description: 'Binary relations, matrix representation, directed graphs, and property analysis (reflexive, symmetric, transitive).',
  },
  {
    to: '/functions',
    icon: ArrowRightLeft,
    title: 'Functions',
    description: 'Mapping diagrams, injective/surjective/bijective detection, composition, and inverse functions.',
  },
  {
    to: '/induction',
    icon: GitBranch,
    title: 'Mathematical Induction',
    description: 'Step-by-step proof visualization, base case verification, and inductive reasoning.',
  },
  {
    to: '/pigeonhole',
    icon: Target,
    title: 'Pigeonhole Principle',
    description: 'If there are more items than containers, at least one container must hold multiple items. Classic problems and visualizations.',
  },
  {
    to: '/inclusion-exclusion',
    icon: Layers,
    title: 'Inclusion-Exclusion',
    description: 'Count accurately by correcting for overlaps: add singles, subtract pairs, add triples. Derangements and divisibility counting.',
  },
  {
    to: '/recurrence',
    icon: Repeat,
    title: 'Recurrence Relations',
    description: 'Solve linear recurrences, compute Fibonacci numbers, characteristic equations, and Tower of Hanoi animation.',
  },
  {
    to: '/graph-algorithms',
    icon: Route,
    title: 'Graph Algorithms',
    description: "Shortest paths (Dijkstra), minimum spanning trees (Prim, Kruskal), BFS, DFS with D3 graph editor.",
  },
]

export default function Home() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-display font-bold tracking-tight text-foreground">
          Axiomara
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Interactive Discrete Mathematics Simulator. Explore mathematics through simulation.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map(({ to, icon: Icon, title, description }) => (
          <Link
            key={to}
            to={to}
            className="group flex flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-emerald-400"
          >
            <div className="mb-3 flex size-10 items-center justify-center rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
              <Icon className="size-5" />
            </div>
            <h2 className="mb-1 text-base font-semibold text-foreground">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
