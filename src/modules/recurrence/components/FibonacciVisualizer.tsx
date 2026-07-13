import { useEffect, useRef, useCallback } from 'react'
import * as d3 from 'd3'

import { useRecurrenceStore } from '@/modules/recurrence/store'

export default function FibonacciVisualizer() {
  const svgRef = useRef<SVGSVGElement>(null)
  const { fibN, fibSeq, setFibN, calcFib } = useRecurrenceStore()

  useEffect(() => {
    calcFib()
  }, [fibN, calcFib])

  const draw = useCallback(() => {
    if (!svgRef.current || fibSeq.length === 0) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 440
    const height = 260
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const margin = { top: 20, right: 20, bottom: 30, left: 40 }
    const plotW = width - margin.left - margin.right
    const plotH = height - margin.top - margin.bottom

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    const xScale = d3.scaleLinear()
      .domain([0, fibSeq.length - 1])
      .range([0, plotW])

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(fibSeq) ?? 1])
      .nice()
      .range([plotH, 0])

    g.append('g')
      .attr('transform', `translate(0,${plotH})`)
      .call(d3.axisBottom(xScale).ticks(Math.min(fibSeq.length, 10)).tickFormat(d3.format('d')))
      .selectAll('text')
      .attr('font-size', 9)
      .attr('fill', '#94a3b8')

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format('.0f')))
      .selectAll('text')
      .attr('font-size', 9)
      .attr('fill', '#94a3b8')

    g.selectAll('.domain, .tick line').attr('stroke', '#334155')

    const line = d3.line<number>()
      .x((_d, i) => xScale(i))
      .y((d) => yScale(d))
      .curve(d3.curveMonotoneX)

    g.append('path')
      .datum(fibSeq)
      .attr('fill', 'none')
      .attr('stroke', '#10b981')
      .attr('stroke-width', 2)
      .attr('d', line)

    g.selectAll('.dot')
      .data(fibSeq)
      .enter()
      .append('circle')
      .attr('cx', (_d, i) => xScale(i))
      .attr('cy', (d) => yScale(d))
      .attr('r', 3)
      .attr('fill', '#10b981')
      .attr('stroke', '#065f46')
      .attr('stroke-width', 1)

    svg.append('text')
      .attr('x', width / 2)
      .attr('y', 12)
      .attr('text-anchor', 'middle')
      .attr('font-size', 10)
      .attr('fill', '#94a3b8')
      .text(`F(0) to F(${fibSeq.length - 1})`)
  }, [fibSeq])

  useEffect(() => {
    draw()
  }, [draw])

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h2 className="mb-3 text-sm font-semibold tracking-wide uppercase text-foreground">
        Fibonacci Sequence
      </h2>
      <div className="mb-3">
        <label className="mb-1 block text-xs font-medium text-muted-foreground">n (compute F(0) to F(n))</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={2}
            max={30}
            value={fibN}
            onChange={(e) => setFibN(parseInt(e.target.value, 10))}
            className="flex-1"
          />
          <span className="w-8 text-right text-sm font-mono text-muted-foreground">{fibN}</span>
        </div>
      </div>
      <svg ref={svgRef} className="w-full" style={{ maxHeight: 260 }} />
      {fibSeq.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {fibSeq.slice(0, 20).map((f, i) => (
            <span key={i} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-foreground">
              F({i})={f}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
