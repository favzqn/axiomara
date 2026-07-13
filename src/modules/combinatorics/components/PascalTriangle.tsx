import { useEffect, useRef, useState, useCallback } from 'react'
import * as d3 from 'd3'
import { pascalTriangle, combination } from '@/modules/combinatorics/engine'
import { Input } from '@/components/ui/input'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import { Grid3x3 } from 'lucide-react'

export default function PascalTriangle() {
  const svgRef = useRef<SVGSVGElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const [depth, setDepth] = useState(10)
  const [selected, setSelected] = useState<{ row: number; col: number } | null>(null)

  const draw = useCallback(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const rows = Math.min(Math.max(depth, 1), 20)
    const tri = pascalTriangle(rows)
    const maxVal = Math.max(...tri.flat())

    const cellSize = 36
    const totalWidth = (rows + 1) * cellSize + 20
    const totalHeight = (rows + 1) * cellSize * 0.866 + 40
    svg.attr('viewBox', `0 0 ${totalWidth} ${totalHeight}`)
    svg.style('width', '100%')
    svg.style('maxHeight', totalHeight)

    const g = svg.append('g').attr('transform', 'translate(10, 20)')

    const colorScale = d3
      .scaleSequential(d3.interpolateRgb('#ecfdf5', '#065f46'))
      .domain([0, Math.log2(maxVal + 1)])

    for (let row = 0; row < rows; row++) {
      const y = row * cellSize * 0.866
      const rowWidth = (row + 1) * cellSize
      const xOffset = (rows * cellSize - rowWidth) / 2

      for (let col = 0; col <= row; col++) {
        const x = xOffset + col * cellSize + cellSize / 2
        const val = tri[row][col]
        const isSelected = selected?.row === row && selected?.col === col
        const isEven = val % 2 === 0

        const cellG = g.append('g')
          .attr('transform', `translate(${x}, ${y})`)
          .style('cursor', 'pointer')

        cellG.append('rect')
          .attr('x', -cellSize / 2 + 2)
          .attr('y', -cellSize / 2 + 2)
          .attr('width', cellSize - 4)
          .attr('height', cellSize - 4)
          .attr('rx', 4)
          .attr('fill', isSelected ? '#10b981' : isEven ? colorScale(Math.log2(val + 1)) : colorScale(Math.log2(val + 1)))
          .attr('fill-opacity', isSelected ? 0.95 : isEven ? 0.3 : 0.55)
          .attr('stroke', isSelected ? '#059669' : 'transparent')
          .attr('stroke-width', isSelected ? 2 : 0)
          .attr('class', 'transition-all duration-150')
          .on('mouseover', function () {
            d3.select(this).attr('stroke', '#059669').attr('stroke-width', 1.5)
            if (tooltipRef.current) {
              tooltipRef.current.style.display = 'block'
              tooltipRef.current.textContent = `C(${row}, ${col}) = ${val.toLocaleString()}`
            }
          })
          .on('mousemove', function (event) {
            if (tooltipRef.current) {
              const rect = svgRef.current!.getBoundingClientRect()
              tooltipRef.current.style.left = `${event.clientX - rect.left + 8}px`
              tooltipRef.current.style.top = `${event.clientY - rect.top - 28}px`
            }
          })
          .on('mouseout', function () {
            d3.select(this)
              .attr('stroke', isSelected ? '#059669' : 'transparent')
              .attr('stroke-width', isSelected ? 2 : 0)
            if (tooltipRef.current) tooltipRef.current.style.display = 'none'
          })
          .on('click', () => {
            setSelected((prev) =>
              prev?.row === row && prev?.col === col ? null : { row, col }
            )
          })

        cellG.append('text')
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'central')
          .attr('font-size', val > 999 ? '8' : val > 99 ? '9' : '10')
          .attr('font-weight', isSelected ? '700' : '500')
          .attr('fill', isSelected ? '#022c22' : '#e2e8f0')
          .text(val > 99999 ? val.toExponential(0) : val.toLocaleString())
      }
    }
  }, [depth, selected])

  useEffect(() => {
    draw()
  }, [draw])

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Grid3x3 className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Pascal's Triangle
        </h2>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <label className="text-xs font-medium text-muted-foreground">Rows</label>
        <Input
          type="number"
          min={1}
          max={20}
          value={depth}
          onChange={(e) => setDepth(Math.min(20, Math.max(1, parseInt(e.target.value, 10) || 1)))}
          className="h-8 w-20 text-sm"
        />
        <input
          type="range"
          min={1}
          max={20}
          value={depth}
          onChange={(e) => setDepth(parseInt(e.target.value, 10))}
          className="flex-1 accent-emerald-600"
        />
      </div>

      <div className="relative overflow-x-auto">
        <div ref={tooltipRef} className="absolute hidden rounded bg-foreground px-2 py-1 text-xs text-background z-10 pointer-events-none" />
        <svg ref={svgRef} className="w-full" />
      </div>

      {selected && (
        <div className="mt-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 dark:border-emerald-800 dark:bg-emerald-950">
          <KaTeXRenderer
            math={`\\binom{${selected.row}}{${selected.col}} = ${combination(selected.row, selected.col).toLocaleString()}`}
            display
            className="text-sm"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Row {selected.row}, position {selected.col}
          </p>
        </div>
      )}
    </div>
  )
}
