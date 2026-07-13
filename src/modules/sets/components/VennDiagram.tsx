import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { useSetsStore } from '@/modules/sets/store'

export default function VennDiagram() {
  const svgRef = useRef<SVGSVGElement>(null)
  const namedSets = useSetsStore((s) => s.namedSets)

  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 400
    const height = 300
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const sets = namedSets.slice(0, 3)
    if (sets.length === 0) {
      svg.append('text')
        .attr('x', width / 2)
        .attr('y', height / 2)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '14')
        .text('Create sets to visualize')
      return
    }

    const colors = ['#059669', '#0284c7', '#d97706']
    const positions = [
      { cx: width / 2 - 55, cy: height / 2 + 10 },
      { cx: width / 2 + 55, cy: height / 2 + 10 },
      { cx: width / 2, cy: height / 2 - 55 },
    ]

    const defs = svg.append('defs')
    sets.forEach((s, i) => {
      defs.append('clipPath')
        .attr('id', `clip-${s.id}`)
        .append('circle')
        .attr('cx', positions[i].cx)
        .attr('cy', positions[i].cy)
        .attr('r', 80)
    })

    sets.forEach((_s, i) => {
      svg.append('circle')
        .attr('cx', positions[i].cx)
        .attr('cy', positions[i].cy)
        .attr('r', 80)
        .attr('fill', colors[i])
        .attr('fill-opacity', 0.15)
        .attr('stroke', colors[i])
        .attr('stroke-width', 1.5)
    })

    sets.forEach((s, i) => {
      const g = svg.append('g')
      const elements = s.elements.slice(0, 5)
      elements.forEach((el, j) => {
        const angle = (j / Math.max(elements.length, 1)) * Math.PI * 2 - Math.PI / 2
        const r = 30
        g.append('text')
          .attr('x', positions[i].cx + Math.cos(angle) * r)
          .attr('y', positions[i].cy + Math.sin(angle) * r)
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'middle')
          .attr('font-size', '11')
          .attr('fill', colors[i])
          .attr('font-family', 'monospace')
          .attr('font-weight', '600')
          .text(el)
      })
    })

    const offsets = [
      { dx: -28, dy: -75 },
      { dx: 28, dy: -75 },
      { dx: 0, dy: -95 },
    ]
    sets.forEach((s, i) => {
      svg.append('text')
        .attr('x', positions[i].cx + offsets[i].dx)
        .attr('y', positions[i].cy + offsets[i].dy)
        .attr('text-anchor', 'middle')
        .attr('font-size', '13')
        .attr('font-weight', '600')
        .attr('fill', colors[i])
        .text(s.name)
    })
  }, [namedSets])

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">Venn Diagram</h3>
      <svg ref={svgRef} className="w-full" style={{ maxHeight: 300 }} />
    </div>
  )
}
