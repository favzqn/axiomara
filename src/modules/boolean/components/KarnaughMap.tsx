import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { useBoolStore } from '@/modules/boolean/store'
import { Button } from '@/components/ui/button'

const GRAY_CODE = ['00', '01', '11', '10']

export default function KarnaughMap() {
  const svgRef = useRef<SVGSVGElement>(null)
  const { kmap, numVars, minterms, toggleMinterm, generateKMap } = useBoolStore()

  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    if (!kmap) {
      const width = 400
      const height = 200
      svg.attr('viewBox', `0 0 ${width} ${height}`)
      svg.append('text')
        .attr('x', width / 2)
        .attr('y', height / 2)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '14')
        .text('Select minterms and generate K-Map')
      return
    }

    const { vars, cells } = kmap
    const cellSize = 60
    const padding = 50
    const rows = cells.length
    const cols = cells[0].length
    const width = cols * cellSize + padding * 2
    const height = rows * cellSize + padding * 2

    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const rowVars = vars.slice(0, Math.ceil(vars.length / 2))
    const colVars = vars.slice(Math.ceil(vars.length / 2))

    // Draw cells
    const g = svg.append('g').attr('transform', `translate(${padding}, ${padding})`)

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = cells[r][c]
        g.append('rect')
          .attr('x', c * cellSize)
          .attr('y', r * cellSize)
          .attr('width', cellSize)
          .attr('height', cellSize)
          .attr('fill', cell.value === 1 ? (cell.grouped ? cell.groupColor + '30' : '#ecfdf5') : '#f8fafc')
          .attr('stroke', '#e2e8f0')
          .attr('stroke-width', 1)

        if (cell.grouped && cell.value === 1) {
          g.append('rect')
            .attr('x', c * cellSize)
            .attr('y', r * cellSize)
            .attr('width', cellSize)
            .attr('height', cellSize)
            .attr('fill', cell.groupColor + '20')
            .attr('stroke', cell.groupColor)
            .attr('stroke-width', 2)
        }

        g.append('text')
          .attr('x', c * cellSize + cellSize / 2)
          .attr('y', r * cellSize + cellSize / 2 - 6)
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'middle')
          .attr('font-size', '18')
          .attr('font-weight', '700')
          .attr('font-family', 'monospace')
          .attr('fill', cell.value === 1 ? '#059669' : '#cbd5e1')
          .text(cell.value)

        g.append('text')
          .attr('x', c * cellSize + cellSize / 2)
          .attr('y', r * cellSize + cellSize / 2 + 10)
          .attr('text-anchor', 'middle')
          .attr('font-size', '9')
          .attr('fill', '#94a3b8')
          .text(`m${cell.minterm}`)
      }
    }

    // Row labels
    for (let r = 0; r < rows; r++) {
      const bits = GRAY_CODE[r].slice(-rowVars.length)
      g.append('text')
        .attr('x', -8)
        .attr('y', r * cellSize + cellSize / 2)
        .attr('text-anchor', 'end')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', '12')
        .attr('font-family', 'monospace')
        .attr('fill', '#64748b')
        .text(bits)
    }

    // Col labels
    for (let c = 0; c < cols; c++) {
      const bits = GRAY_CODE[c].slice(-colVars.length)
      g.append('text')
        .attr('x', c * cellSize + cellSize / 2)
        .attr('y', -8)
        .attr('text-anchor', 'middle')
        .attr('font-size', '12')
        .attr('font-family', 'monospace')
        .attr('fill', '#64748b')
        .text(bits)
    }
  }, [kmap])

  const maxMinterm = Math.pow(2, numVars) - 1

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-3 text-sm font-semibold text-foreground uppercase tracking-wide">Karnaugh Map</h3>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {Array.from({ length: maxMinterm + 1 }, (_, i) => (
          <button
            key={i}
            onClick={() => toggleMinterm(i)}
            className={`rounded-md border px-2 py-0.5 text-xs font-mono transition-colors ${
              minterms.includes(i)
                ? 'border-accent bg-accent/10 text-accent font-semibold'
                : 'border-border text-muted-foreground hover:border-accent/50'
            }`}
          >
            m{i}
          </button>
        ))}
      </div>

      <Button onClick={generateKMap} size="sm" className="mb-3 w-full">
        Generate K-Map
      </Button>

      <svg ref={svgRef} className="w-full" style={{ maxHeight: 300 }} />

      {kmap && kmap.simplified && (
        <div className="mt-3 rounded-md border border-border bg-background px-3 py-2">
          <span className="text-xs text-muted-foreground">Simplified: </span>
          <span className="font-mono text-sm font-semibold text-foreground">{kmap.simplified}</span>
        </div>
      )}
    </div>
  )
}
