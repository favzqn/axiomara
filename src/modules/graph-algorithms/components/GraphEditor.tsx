import { useState, useEffect, useRef, useCallback } from 'react'
import * as d3 from 'd3'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useGraphAlgorithmsStore } from '@/modules/graph-algorithms/store'
import { Plus, Trash2, CircleDot } from 'lucide-react'

type NodeDatum = { id: number; x: number; y: number }
type EdgeDatum = { source: number; target: number; weight: number; index: number }

export default function GraphEditor() {
  const svgRef = useRef<SVGSVGElement>(null)
  const {
    numNodes, edges,
    setNumNodes, addEdge, removeEdge, clearEdges,
  } = useGraphAlgorithmsStore()

  const [newFrom, setNewFrom] = useState(0)
  const [newTo, setNewTo] = useState(1)
  const [newWeight, setNewWeight] = useState(1)
  const [highlightEdge, setHighlightEdge] = useState<number | null>(null)

  const draw = useCallback(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 440
    const height = 300
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const nodes: NodeDatum[] = Array.from({ length: numNodes }, (_, i) => {
      const angle = (2 * Math.PI * i) / numNodes - Math.PI / 2
      const radius = Math.min(width, height) / 2 - 40
      return { id: i, x: width / 2 + radius * Math.cos(angle), y: height / 2 + radius * Math.sin(angle) }
    })

    const edgeData: EdgeDatum[] = edges.map(([s, t, w], i) => ({ source: s, target: t, weight: w, index: i }))

    svg.append('defs')
      .append('marker')
      .attr('id', 'arrow')
      .attr('viewBox', '0 0 10 10')
      .attr('refX', 25)
      .attr('refY', 5)
      .attr('markerWidth', 4)
      .attr('markerHeight', 4)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M 0 0 L 10 5 L 0 10 z')
      .attr('fill', '#94a3b8')

    const edgeGroup = svg.append('g')
    for (const e of edgeData) {
      const sNode = nodes[e.source]
      const tNode = nodes[e.target]
      const isHL = highlightEdge === e.index

      edgeGroup.append('line')
        .attr('x1', sNode.x)
        .attr('y1', sNode.y)
        .attr('x2', tNode.x)
        .attr('y2', tNode.y)
        .attr('stroke', isHL ? '#f59e0b' : '#64748b')
        .attr('stroke-width', isHL ? 3 : 1.5)
        .attr('stroke-opacity', isHL ? 1 : 0.6)

      const mx = (sNode.x + tNode.x) / 2
      const my = (sNode.y + tNode.y) / 2

      svg.append('rect')
        .attr('x', mx - 10)
        .attr('y', my - 8)
        .attr('width', 20)
        .attr('height', 16)
        .attr('rx', 3)
        .attr('fill', isHL ? '#f59e0b' : '#334155')
        .attr('stroke', isHL ? '#f59e0b' : '#475569')

      svg.append('text')
        .attr('x', mx)
        .attr('y', my + 1)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('font-size', 9)
        .attr('font-weight', 600)
        .attr('fill', '#fff')
        .text(e.weight)
    }

    const nodeGroup = svg.append('g')
    for (const n of nodes) {
      const g = nodeGroup.append('g')
        .attr('transform', `translate(${n.x},${n.y})`)
        .style('cursor', 'pointer')

      g.append('circle')
        .attr('r', 16)
        .attr('fill', '#059669')
        .attr('fill-opacity', 0.2)
        .attr('stroke', '#059669')
        .attr('stroke-width', 2)

      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('font-size', 12)
        .attr('font-weight', 600)
        .attr('fill', '#059669')
        .text(n.id + 1)
    }
  }, [numNodes, edges, highlightEdge])

  useEffect(() => {
    draw()
  }, [draw])

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <CircleDot className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Graph Editor
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Nodes</label>
          <Input type="number" min={2} max={10} value={numNodes}
            onChange={(e) => setNumNodes(Math.min(10, Math.max(2, parseInt(e.target.value, 10) || 2)))}
            className="h-8 text-sm" />
        </div>
      </div>

      <svg ref={svgRef} className="w-full mb-3" style={{ maxHeight: 300 }} />

      <div className="grid grid-cols-4 gap-2 mb-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">From</label>
          <Input type="number" min={1} max={numNodes} value={newFrom + 1}
            onChange={(e) => setNewFrom(Math.min(numNodes, Math.max(1, parseInt(e.target.value, 10) || 1)) - 1)}
            className="h-8 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">To</label>
          <Input type="number" min={1} max={numNodes} value={newTo + 1}
            onChange={(e) => setNewTo(Math.min(numNodes, Math.max(1, parseInt(e.target.value, 10) || 1)) - 1)}
            className="h-8 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Weight</label>
          <Input type="number" min={1} value={newWeight}
            onChange={(e) => setNewWeight(Math.max(1, parseInt(e.target.value, 10) || 1))}
            className="h-8 text-sm" />
        </div>
        <div className="flex items-end">
          <Button size="xs" variant="outline" onClick={() => addEdge(newFrom, newTo, newWeight)} className="w-full">
            <Plus className="size-3 mr-1" /> Add
          </Button>
        </div>
      </div>

      <div className="space-y-1 max-h-32 overflow-y-auto">
        {edges.map(([from, to, w], i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded bg-muted px-2 py-1 text-xs"
            onMouseEnter={() => setHighlightEdge(i)}
            onMouseLeave={() => setHighlightEdge(null)}
          >
            <span className="font-mono">
              {from + 1} → {to + 1} (w={w})
            </span>
            <button onClick={() => removeEdge(i)} className="text-red-500 hover:text-red-700">
              <Trash2 className="size-3" />
            </button>
          </div>
        ))}
      </div>

      <Button variant="outline" size="xs" className="mt-2" onClick={clearEdges}>Clear All</Button>
    </div>
  )
}
