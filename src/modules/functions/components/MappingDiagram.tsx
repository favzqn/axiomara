import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { useFunctionsStore } from '@/modules/functions/store'
import { isInjective, isSurjective } from '@/modules/functions/engine'

export default function MappingDiagram() {
  const svgRef = useRef<SVGSVGElement>(null)
  const { currentFunction, composedFunction } = useFunctionsStore()

  const fn = composedFunction ?? currentFunction

  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    if (!fn) {
      svg
        .attr('viewBox', '0 0 400 200')
        .append('text')
        .attr('x', 200)
        .attr('y', 100)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '14')
        .text('Build a function to visualize')
      return
    }

    const width = 400
    const height = 180
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const inj = isInjective(fn)
    const sur = isSurjective(fn)

    const domainX = 110
    const codomainX = 290
    const spacing = Math.min(50, (height - 60) / Math.max(fn.domain.length, fn.codomain.length, 1))
    const startY = (height - spacing * Math.max(fn.domain.length, fn.codomain.length, 1)) / 2 + 20

    const defs = svg.append('defs')
    defs
      .append('marker')
      .attr('id', 'arrowhead')
      .attr('viewBox', '0 0 10 7')
      .attr('refX', 10)
      .attr('refY', 3.5)
      .attr('markerWidth', 8)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('polygon')
      .attr('points', '0 0, 10 3.5, 0 7')
      .attr('fill', '#6366f1')

    svg
      .append('text')
      .attr('x', domainX)
      .attr('y', 16)
      .attr('text-anchor', 'middle')
      .attr('font-size', '11')
      .attr('font-weight', '600')
      .attr('fill', '#059669')
      .text(fn.name.split(' ')[0] + ' domain')

    svg
      .append('text')
      .attr('x', codomainX)
      .attr('y', 16)
      .attr('text-anchor', 'middle')
      .attr('font-size', '11')
      .attr('font-weight', '600')
      .attr('fill', '#0284c7')
      .text('codomain')

    const domainPositions = new Map<string, { x: number; y: number }>()
    fn.domain.forEach((el, i) => {
      const y = startY + i * spacing
      domainPositions.set(String(el), { x: domainX, y })
    })

    const codomainPositions = new Map<string, { x: number; y: number }>()
    fn.codomain.forEach((el, i) => {
      const y = startY + i * spacing
      codomainPositions.set(String(el), { x: codomainX, y })
    })

    const hitTargets = new Set(fn.mappings.map((m) => String(m.to)))

    codomainPositions.forEach((pos, el) => {
      const hit = hitTargets.has(el)
      svg
        .append('ellipse')
        .attr('cx', pos.x)
        .attr('cy', pos.y)
        .attr('rx', 28)
        .attr('ry', 14)
        .attr('fill', sur ? (hit ? '#dbeafe' : '#fef2f2') : (hit ? '#dbeafe' : '#fef2f2'))
        .attr('stroke', sur ? '#0284c7' : (hit ? '#0284c7' : '#dc2626'))
        .attr('stroke-width', 1.5)
      svg
        .append('text')
        .attr('x', pos.x)
        .attr('y', pos.y)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', '12')
        .attr('font-family', 'monospace')
        .attr('font-weight', '600')
        .attr('fill', '#0284c7')
        .text(el)
    })

    domainPositions.forEach((pos, el) => {
      svg
        .append('ellipse')
        .attr('cx', pos.x)
        .attr('cy', pos.y)
        .attr('rx', 28)
        .attr('ry', 14)
        .attr('fill', '#dcfce7')
        .attr('stroke', '#059669')
        .attr('stroke-width', 1.5)
      svg
        .append('text')
        .attr('x', pos.x)
        .attr('y', pos.y)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', '12')
        .attr('font-family', 'monospace')
        .attr('font-weight', '600')
        .attr('fill', '#059669')
        .text(el)
    })

    fn.mappings.forEach((m, i) => {
      const from = domainPositions.get(String(m.from))
      const to = codomainPositions.get(String(m.to))
      if (!from || !to) return

      const arrowColor = inj ? '#6366f1' : '#f59e0b'

      svg
        .append('line')
        .attr('x1', from.x + 28)
        .attr('y1', from.y)
        .attr('x2', to.x - 28)
        .attr('y2', to.y)
        .attr('stroke', arrowColor)
        .attr('stroke-width', 2)
        .attr('marker-end', 'url(#arrowhead)')
        .attr('opacity', 0)
        .transition()
        .delay(i * 120)
        .duration(400)
        .attr('opacity', 1)
    })
  }, [fn])

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">
        Mapping Diagram
      </h3>
      <svg ref={svgRef} className="w-full" style={{ maxHeight: 220 }} />
      {fn && (
        <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-0.5 bg-indigo-500 rounded" /> arrows
          </span>
          <span>
            {isInjective(fn) ? 'Injective ✓' : 'Not injective (collisions)'}
          </span>
          <span>
            {isSurjective(fn) ? 'Surjective ✓' : 'Not surjective (gaps)'}
          </span>
        </div>
      )}
    </div>
  )
}
