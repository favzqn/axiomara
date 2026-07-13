import { useEffect, useRef, useCallback } from 'react'
import * as d3 from 'd3'
import { useInclusionExclusionStore } from '@/modules/inclusion-exclusion/store'

export default function SetVisualizer() {
  const svgRef = useRef<SVGSVGElement>(null)
  const { setA, setB, setC } = useInclusionExclusionStore()

  const draw = useCallback(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 440
    const height = 300
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const cx = width / 2
    const cy = height / 2 + 10
    const r = 70
    const offset = 45

    const circles = [
      { label: 'A', color: '#3b82f6', cx: cx - offset, cy: cy - 15, count: setA },
      { label: 'B', color: '#10b981', cx: cx + offset, cy: cy - 15, count: setB },
      { label: 'C', color: '#f59e0b', cx: cx, cy: cy + 25, count: setC },
    ]

    svg.append('text')
      .attr('x', width / 2)
      .attr('y', 20)
      .attr('text-anchor', 'middle')
      .attr('font-size', 11)
      .attr('fill', '#94a3b8')
      .text('Venn Diagram — Overlapping sets')

    for (const c of circles) {
      svg.append('circle')
        .attr('cx', c.cx)
        .attr('cy', c.cy)
        .attr('r', r)
        .attr('fill', c.color)
        .attr('fill-opacity', 0.12)
        .attr('stroke', c.color)
        .attr('stroke-width', 1.5)
    }

    const labels = [
      { text: `|A|=${setA}`, x: cx - offset - 30, y: cy - 60, color: '#3b82f6' },
      { text: `|B|=${setB}`, x: cx + offset - 10, y: cy - 60, color: '#10b981' },
      { text: `|C|=${setC}`, x: cx - 8, y: cy + r + 30, color: '#f59e0b' },
    ]

    for (const lbl of labels) {
      svg.append('text')
        .attr('x', lbl.x)
        .attr('y', lbl.y)
        .attr('text-anchor', 'middle')
        .attr('font-size', 11)
        .attr('font-weight', 600)
        .attr('fill', lbl.color)
        .text(lbl.text)
    }

    const union = Math.max(0, setA + setB + setC - 5 - 3 - 4 + 1)
    svg.append('text')
      .attr('x', width / 2)
      .attr('y', height - 15)
      .attr('text-anchor', 'middle')
      .attr('font-size', 11)
      .attr('fill', '#94a3b8')
      .text(`|A ∪ B ∪ C| ≈ ${union}`)
  }, [setA, setB, setC])

  useEffect(() => {
    draw()
  }, [draw])

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h2 className="mb-3 text-sm font-semibold tracking-wide uppercase text-foreground">
        Venn Diagram
      </h2>
      <svg ref={svgRef} className="w-full" style={{ maxHeight: 300 }} />
    </div>
  )
}
