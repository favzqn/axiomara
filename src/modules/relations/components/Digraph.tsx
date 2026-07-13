import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { useRelationsStore } from '@/modules/relations/store'
import { GitBranch } from 'lucide-react'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { toLatex } from '@/modules/relations/engine'

export default function Digraph() {
  const svgRef = useRef<SVGSVGElement>(null)
  const relation = useRelationsStore((s) => s.relation)
  const universe = useRelationsStore((s) => s.universe)
  const [layout, setLayout] = useState<'circular' | 'force'>('circular')

  useEffect(() => {
    if (!svgRef.current || !relation) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 420
    const height = 340
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const labels = universe.split(',').map((s) => s.trim()).filter(Boolean)
    if (labels.length === 0) return

    const defs = svg.append('defs')

    defs.append('marker')
      .attr('id', 'arrowhead')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 22)
      .attr('refY', 0)
      .attr('markerWidth', 8)
      .attr('markerHeight', 8)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-4L10,0L0,4')
      .attr('fill', '#64748b')

    defs.append('marker')
      .attr('id', 'arrowhead-self')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 8)
      .attr('refY', 0)
      .attr('markerWidth', 7)
      .attr('markerHeight', 7)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-4L10,0L0,4')
      .attr('fill', '#64748b')

    const cx = width / 2
    const cy = height / 2
    const radius = Math.min(width, height) / 2 - 50

    const positions = labels.map((_, i) => {
      if (layout === 'force') {
        const spread = radius * 0.8
        return {
          x: cx + (Math.random() - 0.5) * spread * 2,
          y: cy + (Math.random() - 0.5) * spread * 2,
        }
      }
      const angle = (i / labels.length) * Math.PI * 2 - Math.PI / 2
      return {
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
      }
    })

    const indexMap = new Map(labels.map((l, i) => [l, i]))

    const nodeData = labels.map((label, i) => ({
      id: label,
      x: positions[i].x,
      y: positions[i].y,
      index: i,
    }))

    const edgeData: { source: string; target: string }[] = []
    for (const [a, b] of relation.elements) {
      edgeData.push({ source: String(a), target: String(b) })
    }

    if (layout === 'force') {
      const simNodes = nodeData.map((n) => ({ ...n }))
      const simLinks = edgeData.map((e) => ({
        source: simNodes.find((n) => n.id === e.source)!,
        target: simNodes.find((n) => n.id === e.target)!,
      }))

      const simulation = d3.forceSimulation(simNodes as d3.SimulationNodeDatum[])
        .force('link', d3.forceLink(simLinks as d3.SimulationLinkDatum<d3.SimulationNodeDatum>[]).id((d: d3.SimulationNodeDatum) => (d as { id: string }).id).distance(120))
        .force('charge', d3.forceManyBody().strength(-400))
        .force('center', d3.forceCenter(cx, cy).strength(0.05))
        .force('collision', d3.forceCollide(35))
        .force('x', d3.forceX(cx).strength(0.03))
        .force('y', d3.forceY(cy).strength(0.03))
        .stop()

      for (let i = 0; i < 300; i++) simulation.tick()

      simNodes.forEach((n, i) => {
        nodeData[i].x = n.x ?? positions[i].x
        nodeData[i].y = n.y ?? positions[i].y
      })
    }

    const g = svg.append('g')

    // Edges
    for (const edge of edgeData) {
      const si = indexMap.get(edge.source)
      const ti = indexMap.get(edge.target)
      if (si === undefined || ti === undefined) continue

      if (si === ti) {
        const node = nodeData[si]
        const loopR = 18
        g.append('path')
          .attr('d', `M${node.x - loopR},${node.y - 2} C${node.x - loopR - 16},${node.y - loopR - 16} ${node.x + loopR + 16},${node.y - loopR - 16} ${node.x + loopR},${node.y - 2}`)
          .attr('fill', 'none')
          .attr('stroke', '#d97706')
          .attr('stroke-width', 1.5)
          .attr('marker-end', 'url(#arrowhead-self)')
      } else {
        const src = nodeData[si]
        const tgt = nodeData[ti]
        const dx = tgt.x - src.x
        const dy = tgt.y - src.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist === 0) continue
        const ux = dx / dist
        const uy = dy / dist
        const startX = src.x + ux * 18
        const startY = src.y + uy * 18
        const endX = tgt.x - ux * 18
        const endY = tgt.y - uy * 18

        const hasReverse = edgeData.some(
          (e2) => e2.source === edge.target && e2.target === edge.source
        )
        const offsetX = hasReverse ? -uy * 10 : 0
        const offsetY = hasReverse ? ux * 10 : 0

        g.append('line')
          .attr('x1', startX + offsetX)
          .attr('y1', startY + offsetY)
          .attr('x2', endX + offsetX)
          .attr('y2', endY + offsetY)
          .attr('stroke', '#64748b')
          .attr('stroke-width', 1.5)
          .attr('marker-end', 'url(#arrowhead)')
      }
    }

    // Nodes
    nodeData.forEach((node) => {
      g.append('circle')
        .attr('cx', node.x)
        .attr('cy', node.y)
        .attr('r', 16)
        .attr('fill', '#059669')
        .attr('fill-opacity', 0.12)
        .attr('stroke', '#059669')
        .attr('stroke-width', 1.5)

      g.append('text')
        .attr('x', node.x)
        .attr('y', node.y)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', 12)
        .attr('font-weight', 700)
        .attr('font-family', 'monospace')
        .attr('fill', '#059669')
        .text(node.id)
    })
  }, [relation, universe, layout])

  if (!relation) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
          <GitBranch className="size-4 text-emerald-600 dark:text-emerald-400" />
          Directed Graph
        </h3>
        <div className="text-xs text-muted-foreground py-8 text-center">Build a relation to see the directed graph</div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
          <GitBranch className="size-4 text-emerald-600 dark:text-emerald-400" />
          Directed Graph
        </h3>
        <div className="flex gap-1">
          {(['circular', 'force'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLayout(l)}
              className={`px-2 py-0.5 text-[10px] font-medium rounded border ${
                layout === l
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-border text-muted-foreground hover:bg-muted'
              }`}
            >
              {l === 'circular' ? 'Circular' : 'Force'}
            </button>
          ))}
        </div>
      </div>

      <svg ref={svgRef} className="w-full" style={{ maxHeight: 340 }} />

      <div className="text-xs overflow-x-auto border-t border-border pt-2">
        <KaTeXRenderer math={`R = ${toLatex(relation)}`} display />
      </div>
    </div>
  )
}
