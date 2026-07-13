import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useGraphAlgorithmsStore } from '@/modules/graph-algorithms/store'
import { Play } from 'lucide-react'

const algos = [
  { value: 'dijkstra', label: "Dijkstra's (Shortest Path)" },
  { value: 'prim', label: "Prim's (MST)" },
  { value: 'kruskal', label: "Kruskal's (MST)" },
  { value: 'bfs', label: 'BFS (Breadth-First)' },
  { value: 'dfs', label: 'DFS (Depth-First)' },
] as const

export default function AlgorithmVisualizer() {
  const {
    selectedAlgo, source, numNodes,
    dijkstraResult, primResult, kruskalResult, bfsResult, dfsResult,
    setSelectedAlgo, setSource, runAlgorithm,
  } = useGraphAlgorithmsStore()

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h2 className="mb-3 text-sm font-semibold tracking-wide uppercase text-foreground">
        Run Algorithm
      </h2>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Algorithm</label>
          <select
            value={selectedAlgo}
            onChange={(e) => setSelectedAlgo(e.target.value as typeof selectedAlgo)}
            className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm"
          >
            {algos.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </select>
        </div>

        {(selectedAlgo === 'dijkstra' || selectedAlgo === 'bfs' || selectedAlgo === 'dfs') && (
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Source Node</label>
            <Input type="number" min={1} max={numNodes} value={source + 1}
              onChange={(e) => setSource(Math.min(numNodes, Math.max(1, parseInt(e.target.value, 10) || 1)) - 1)}
              className="h-9 text-sm" />
          </div>
        )}

        <div className="flex gap-2">
          <Button onClick={runAlgorithm} size="sm" className="flex-1">
            <Play className="size-3 mr-1" /> Run
          </Button>
        </div>
      </div>

      {dijkstraResult && selectedAlgo === 'dijkstra' && (
        <div className="mt-4 space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Dijkstra Result</h3>
          <div className="rounded-md border border-border bg-background overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-muted">
                  <th className="px-2 py-1.5 text-left font-medium">Node</th>
                  <th className="px-2 py-1.5 text-left font-medium">Distance</th>
                  <th className="px-2 py-1.5 text-left font-medium">Path</th>
                </tr>
              </thead>
              <tbody>
                {dijkstraResult.distances.map((d, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="px-2 py-1.5 font-mono">{i + 1}</td>
                    <td className="px-2 py-1.5 font-mono">{d === Infinity ? '∞' : d}</td>
                    <td className="px-2 py-1.5 font-mono text-muted-foreground">
                      {dijkstraResult.path[i].length > 0 ? dijkstraResult.path[i].map(n => n + 1).join(' → ') : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {primResult && selectedAlgo === 'prim' && (
        <div className="mt-4 space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Prim MST Result</h3>
          <div className="rounded-md border border-border bg-background px-3 py-2">
            {primResult.edges.map(([from, to, w], i) => (
              <div key={i} className="text-xs font-mono py-0.5">
                {from + 1} ↔ {to + 1} (weight {w})
              </div>
            ))}
            <div className="mt-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
              Total weight: {primResult.totalWeight}
            </div>
          </div>
        </div>
      )}

      {kruskalResult && selectedAlgo === 'kruskal' && (
        <div className="mt-4 space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Kruskal MST Result</h3>
          <div className="rounded-md border border-border bg-background px-3 py-2">
            {kruskalResult.edges.map(([from, to, w], i) => (
              <div key={i} className="text-xs font-mono py-0.5">
                {from + 1} ↔ {to + 1} (weight {w})
              </div>
            ))}
            <div className="mt-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
              Total weight: {kruskalResult.totalWeight}
            </div>
          </div>
        </div>
      )}

      {bfsResult.length > 0 && selectedAlgo === 'bfs' && (
        <div className="mt-4 space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">BFS Traversal Order</h3>
          <div className="flex flex-wrap gap-1">
            {bfsResult.map((n, i) => (
              <span key={i} className="rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 px-1.5 py-0.5 font-mono text-xs">
                {i + 1}: {n + 1}
              </span>
            ))}
          </div>
        </div>
      )}

      {dfsResult.length > 0 && selectedAlgo === 'dfs' && (
        <div className="mt-4 space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">DFS Traversal Order</h3>
          <div className="flex flex-wrap gap-1">
            {dfsResult.map((n, i) => (
              <span key={i} className="rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 px-1.5 py-0.5 font-mono text-xs">
                {i + 1}: {n + 1}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
