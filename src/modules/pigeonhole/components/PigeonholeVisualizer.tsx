import { useState, useEffect, useRef, useCallback } from 'react'
import * as d3 from 'd3'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Boxes } from 'lucide-react'
import { checkPigeonhole } from '@/modules/pigeonhole/engine'

export default function PigeonholeVisualizer() {
  const [items, setItems] = useState(10)
  const [containers, setContainers] = useState(4)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const result = checkPigeonhole(items, containers)

  const draw = useCallback(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 440
    const height = 260
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const containerWidth = Math.min(60, (width - 40) / containers - 8)
    const containerHeight = 140
    const startX = (width - containers * (containerWidth + 8)) / 2
    const baseY = height - 30

    const distribution: number[] = new Array(containers).fill(0)
    for (let i = 0; i < Math.min(step, items); i++) {
      const minIdx = distribution.indexOf(Math.min(...distribution))
      distribution[minIdx]++
    }

    const threshold = Math.ceil(items / containers)

    for (let c = 0; c < containers; c++) {
      const x = startX + c * (containerWidth + 8)
      const count = distribution[c]
      const overflow = count >= threshold

      svg.append('rect')
        .attr('x', x)
        .attr('y', baseY - containerHeight)
        .attr('width', containerWidth)
        .attr('height', containerHeight)
        .attr('rx', 4)
        .attr('fill', overflow ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.05)')
        .attr('stroke', overflow ? '#ef4444' : '#10b981')
        .attr('stroke-width', overflow ? 2.5 : 1.5)

      svg.append('text')
        .attr('x', x + containerWidth / 2)
        .attr('y', baseY + 14)
        .attr('text-anchor', 'middle')
        .attr('font-size', 10)
        .attr('fill', '#94a3b8')
        .text(`Box ${c + 1}`)

      const itemRadius = Math.min(10, containerWidth / 3 - 2)
      const cols = Math.max(1, Math.floor((containerWidth - 4) / (itemRadius * 2 + 2)))

      for (let i = 0; i < count; i++) {
        const col = i % cols
        const row = Math.floor(i / cols)
        const cx = x + containerWidth / 2 - ((cols - 1) * (itemRadius * 2 + 2)) / 2 + col * (itemRadius * 2 + 2)
        const cy = baseY - 12 - row * (itemRadius * 2 + 2) - itemRadius

        svg.append('circle')
          .attr('cx', cx)
          .attr('cy', cy)
          .attr('r', itemRadius)
          .attr('fill', overflow && count >= threshold ? '#fca5a5' : '#6ee7b7')
          .attr('stroke', overflow && count >= threshold ? '#ef4444' : '#10b981')
          .attr('stroke-width', 1)
          .style('opacity', 0)
          .transition()
          .duration(200)
          .style('opacity', 1)
      }

      if (count > 0) {
        svg.append('text')
          .attr('x', x + containerWidth / 2)
          .attr('y', baseY - containerHeight - 8)
          .attr('text-anchor', 'middle')
          .attr('font-size', 11)
          .attr('font-weight', 600)
          .attr('fill', overflow ? '#ef4444' : '#10b981')
          .text(`${count}`)
      }
    }

    svg.append('text')
      .attr('x', width / 2)
      .attr('y', 16)
      .attr('text-anchor', 'middle')
      .attr('font-size', 11)
      .attr('fill', '#94a3b8')
      .text(`Placing item ${Math.min(step, items)} of ${items} | Threshold: ⌈${items}/${containers}⌉ = ${threshold}`)
  }, [items, containers, step])

  useEffect(() => {
    draw()
  }, [draw])

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setStep((prev) => {
          if (prev >= items) {
            setPlaying(false)
            return prev
          }
          return prev + 1
        })
      }, 400)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [playing, items])

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Boxes className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Pigeonhole Visualizer
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Items (pigeons)</label>
          <Input
            type="number"
            min={1}
            max={30}
            value={items}
            onChange={(e) => {
              const v = Math.min(30, Math.max(1, parseInt(e.target.value, 10) || 1))
              setItems(v)
              setStep(0)
              setPlaying(false)
            }}
            className="h-8 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Containers (holes)</label>
          <Input
            type="number"
            min={1}
            max={12}
            value={containers}
            onChange={(e) => {
              const v = Math.min(12, Math.max(1, parseInt(e.target.value, 10) || 1))
              setContainers(v)
              setStep(0)
              setPlaying(false)
            }}
            className="h-8 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Badge variant={result.holds ? 'destructive' : 'outline'} className="text-xs font-mono">
          {result.holds ? 'Overflow guaranteed' : 'No overflow'}
        </Badge>
        <Badge variant="outline" className="text-xs font-mono">
          min per box: {result.pigeonholes}
        </Badge>
      </div>

      <svg ref={svgRef} className="w-full" style={{ maxHeight: 260 }} />

      <div className="mt-3 flex items-center gap-2">
        <Button variant="outline" size="xs" onClick={() => { setStep(0); setPlaying(false) }}>
          Reset
        </Button>
        <Button variant="outline" size="xs" onClick={() => setStep((p) => Math.max(0, p - 1))} disabled={step === 0}>
          Prev
        </Button>
        <Button variant={playing ? 'destructive' : 'default'} size="xs" onClick={() => setPlaying(!playing)}>
          {playing ? 'Stop' : 'Play'}
        </Button>
        <Button variant="outline" size="xs" onClick={() => setStep((p) => Math.min(items, p + 1))} disabled={step >= items}>
          Next
        </Button>
      </div>

      <p className="mt-2 text-xs text-muted-foreground">{result.explanation}</p>
    </div>
  )
}
