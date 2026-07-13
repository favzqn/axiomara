import GraphEditor from '@/modules/graph-algorithms/components/GraphEditor'
import AlgorithmVisualizer from '@/modules/graph-algorithms/components/AlgorithmVisualizer'
import TheorySection from '@/modules/shared/TheorySection'
import { graphAlgorithmsTheory } from '@/modules/graph-algorithms/theory'

export default function GraphAlgorithmsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Graph Algorithms</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Shortest paths, minimum spanning trees, and graph traversals with D3 visualizations.
        </p>
      </div>
      <div className="mb-6">
        <TheorySection topics={graphAlgorithmsTheory} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <GraphEditor />
        </div>
        <div className="space-y-4">
          <AlgorithmVisualizer />
        </div>
      </div>
    </div>
  )
}
