import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { useRelationsStore } from '@/modules/relations/store'
import { Grid3x3 } from 'lucide-react'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { matrixToLatex } from '@/modules/relations/engine'

export default function RelationMatrix() {
  const svgRef = useRef<SVGSVGElement>(null)
  const matrix = useRelationsStore((s) => s.matrix)
  const universe = useRelationsStore((s) => s.universe)
  const properties = useRelationsStore((s) => s.properties)

  const reflexive = properties.find((p) => p.property === 'reflexive')?.holds
  const symmetric = properties.find((p) => p.property === 'symmetric')?.holds

  useEffect(() => {
    if (!svgRef.current || !matrix || matrix.length === 0) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const n = matrix.length
    const cellSize = 40
    const margin = { top: 36, left: 56, right: 8, bottom: 8 }
    const width = margin.left + n * cellSize + margin.right
    const height = margin.top + n * cellSize + margin.bottom

    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const labels = universe.split(',').map((s) => s.trim()).filter(Boolean).slice(0, n)

    const g = svg.append('g')

    // Column headers
    labels.forEach((label, j) => {
      g.append('text')
        .attr('x', margin.left + j * cellSize + cellSize / 2)
        .attr('y', margin.top - 10)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', 12)
        .attr('font-weight', 600)
        .attr('font-family', 'monospace')
        .attr('fill', '#059669')
        .text(label)
    })

    // Row headers
    labels.forEach((label, i) => {
      g.append('text')
        .attr('x', margin.left - 10)
        .attr('y', margin.top + i * cellSize + cellSize / 2)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', 12)
        .attr('font-weight', 600)
        .attr('font-family', 'monospace')
        .attr('fill', '#059669')
        .text(label)
    })

    // Cells
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = margin.left + j * cellSize
        const y = margin.top + i * cellSize
        const val = matrix[i][j]

        let fill = val === 1 ? '#059669' : 'transparent'
        let opacity = val === 1 ? 0.85 : 0.05
        let strokeColor = '#e2e8f0'

        if (val === 1 && i === j) {
          fill = '#d97706'
          opacity = 0.9
          strokeColor = '#d97706'
        } else if (val === 1 && i !== j && matrix[j]?.[i] === 1) {
          fill = '#0284c7'
          opacity = 0.85
          strokeColor = '#0284c7'
        }

        g.append('rect')
          .attr('x', x)
          .attr('y', y)
          .attr('width', cellSize - 2)
          .attr('height', cellSize - 2)
          .attr('rx', 3)
          .attr('fill', fill)
          .attr('fill-opacity', opacity)
          .attr('stroke', strokeColor)
          .attr('stroke-width', 1)

        g.append('text')
          .attr('x', x + cellSize / 2 - 1)
          .attr('y', y + cellSize / 2 - 1)
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'middle')
          .attr('font-size', 14)
          .attr('font-weight', 700)
          .attr('font-family', 'monospace')
          .attr('fill', val === 1 ? 'white' : '#94a3b8')
          .text(val)
      }
    }

    // Legend
    const legendG = svg.append('g')
      .attr('transform', `translate(${margin.left}, ${height - 4})`)

    const legendItems = [
      { color: '#d97706', label: 'Diagonal (reflexive)' },
      { color: '#0284c7', label: 'Symmetric pair' },
      { color: '#059669', label: '1 = related' },
    ]

    legendItems.forEach((item, i) => {
      const gx = legendG.append('g')
        .attr('transform', `translate(${i * 140}, 0)`)
      gx.append('rect')
        .attr('width', 10)
        .attr('height', 10)
        .attr('rx', 2)
        .attr('fill', item.color)
        .attr('fill-opacity', 0.85)
      gx.append('text')
        .attr('x', 14)
        .attr('y', 8)
        .attr('font-size', 9)
        .attr('fill', '#64748b')
        .text(item.label)
    })
  }, [matrix, universe, reflexive, symmetric])

  if (!matrix || matrix.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
          <Grid3x3 className="size-4 text-emerald-600 dark:text-emerald-400" />
          Relation Matrix
        </h3>
        <div className="text-xs text-muted-foreground py-8 text-center">Build a relation to see the matrix</div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-3">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
        <Grid3x3 className="size-4 text-emerald-600 dark:text-emerald-400" />
        Relation Matrix
      </h3>
      <svg ref={svgRef} className="w-full" style={{ maxHeight: 320 }} />
      <div className="text-xs overflow-x-auto pt-1 border-t border-border">
        <KaTeXRenderer math={matrixToLatex(matrix)} display />
      </div>
    </div>
  )
}
