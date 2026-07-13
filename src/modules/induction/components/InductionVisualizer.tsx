import { useEffect, useRef, useState, useCallback } from 'react'
import * as d3 from 'd3'
import { Button } from '@/components/ui/button'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { useInductionStore } from '../store'

const DOMINO_W = 32
const DOMINO_H = 64
const GAP = 10
const SVG_W = 600
const SVG_H = 160

interface Domino {
  id: number
  label: string
  type: 'base' | 'hypothesis' | 'step' | 'conclusion'
  x: number
  fallen: boolean
}

const typeColors: Record<string, string> = {
  base: '#10b981',
  hypothesis: '#3b82f6',
  step: '#8b5cf6',
  conclusion: '#f59e0b',
}

function buildDominos(inductionType: string): Domino[] {
  const items: { label: string; type: Domino['type'] }[] = [
    { label: 'n=1', type: 'base' },
    { label: 'P(k)', type: 'hypothesis' },
    { label: 'P(k)→P(k+1)', type: 'step' },
    { label: '∀n, P(n)', type: 'conclusion' },
  ]

  if (inductionType === 'strong') {
    items.splice(1, 0, { label: 'P(1)', type: 'hypothesis' })
    items.splice(2, 0, { label: 'P(2)', type: 'hypothesis' })
  }

  return items.map((item, i) => ({
    id: i,
    ...item,
    x: 20 + i * (DOMINO_W + GAP),
    fallen: false,
  }))
}

export default function InductionVisualizer() {
  const svgRef = useRef<SVGSVGElement>(null)
  const animRef = useRef<number | null>(null)
  const domRef = useRef<Domino[]>([])
  const { currentProof, selectedType } = useInductionStore()
  const [isPlaying, setIsPlaying] = useState(false)

  const drawDominos = useCallback(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    const dominoes = domRef.current

    svg.selectAll('*').remove()

    svg
      .attr('viewBox', `0 0 ${SVG_W} ${SVG_H}`)
      .attr('width', '100%')
      .attr('height', SVG_H)

    const defs = svg.append('defs')
    const marker = defs.append('marker')
      .attr('id', 'arrowhead')
      .attr('viewBox', '0 0 10 7')
      .attr('refX', 10)
      .attr('refY', 3.5)
      .attr('markerWidth', 8)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
    marker.append('polygon')
      .attr('points', '0 0, 10 3.5, 0 7')
      .attr('fill', '#9ca3af')

    svg.append('line')
      .attr('x1', 0)
      .attr('y1', SVG_H - 10)
      .attr('x2', SVG_W)
      .attr('y2', SVG_H - 10)
      .attr('stroke', '#d1d5db')
      .attr('stroke-width', 1.5)
      .attr('stroke-dasharray', '4,4')

    dominoes.forEach((d) => {
      const g = svg.append('g')
        .attr('transform', `translate(${d.x}, ${SVG_H - DOMINO_H - 10})`)

      g.append('rect')
        .attr('width', DOMINO_W)
        .attr('height', DOMINO_H)
        .attr('rx', 3)
        .attr('fill', typeColors[d.type])
        .attr('opacity', d.fallen ? 0.9 : 0.7)
        .attr('stroke', typeColors[d.type])
        .attr('stroke-width', 1.5)

      if (d.fallen) {
        g.attr('transform', `translate(${d.x}, ${SVG_H - DOMINO_H - 10}) rotate(-70, ${DOMINO_W / 2}, ${DOMINO_H})`)
      }

      g.append('text')
        .attr('x', DOMINO_W / 2)
        .attr('y', DOMINO_H / 2)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('fill', '#fff')
        .attr('font-size', '7')
        .attr('font-weight', '600')
        .text(d.label)
    })

    for (let i = 1; i < dominoes.length; i++) {
      if (dominoes[i - 1].fallen && dominoes[i].fallen) {
        svg.append('line')
          .attr('x1', dominoes[i - 1].x + DOMINO_W + 2)
          .attr('y1', SVG_H - DOMINO_H / 2 - 10)
          .attr('x2', dominoes[i].x - 2)
          .attr('y2', SVG_H - DOMINO_H / 2 - 10)
          .attr('stroke', '#9ca3af')
          .attr('stroke-width', 1.5)
          .attr('stroke-dasharray', '3,3')
          .attr('marker-end', 'url(#arrowhead)')
      }
    }

    const legendY = 8
    const types = dominoes.map((d) => d.type)
    const uniqueTypes = [...new Set(types)]
    uniqueTypes.forEach((t, i) => {
      const lx = SVG_W - uniqueTypes.length * 90 + i * 90
      svg.append('rect')
        .attr('x', lx)
        .attr('y', legendY)
        .attr('width', 10)
        .attr('height', 10)
        .attr('rx', 2)
        .attr('fill', typeColors[t])
      svg.append('text')
        .attr('x', lx + 14)
        .attr('y', legendY + 9)
        .attr('font-size', '9')
        .attr('fill', '#6b7280')
        .text(t.charAt(0).toUpperCase() + t.slice(1))
    })
  }, [])

  const resetDominos = useCallback(() => {
    domRef.current = buildDominos(currentProof?.type || selectedType)
    setIsPlaying(false)
    if (animRef.current !== null) {
      clearTimeout(animRef.current)
      animRef.current = null
    }
    drawDominos()
  }, [currentProof?.type, selectedType, drawDominos])

  useEffect(() => {
    resetDominos()
  }, [resetDominos])

  const animate = useCallback(() => {
    const dominoes = domRef.current
    let current = 0

    const fallNext = () => {
      if (current >= dominoes.length) {
        setIsPlaying(false)
        return
      }
      dominoes[current].fallen = true
      drawDominos()
      current++
      animRef.current = window.setTimeout(fallNext, 600)
    }

    fallNext()
  }, [drawDominos])

  useEffect(() => {
    if (isPlaying) animate()
    return () => {
      if (animRef.current !== null) clearTimeout(animRef.current)
    }
  }, [isPlaying, animate])

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-foreground">
          {currentProof?.type === 'strong' ? 'Strong Induction' : currentProof?.type === 'extended' ? 'Extended Induction' : 'Simple Induction'} Domino Chain
        </h4>
        <div className="flex gap-2">
          <Button variant="outline" size="icon-xs" onClick={resetDominos}>
            <RotateCcw className="size-3" />
          </Button>
          <Button
            variant={isPlaying ? 'secondary' : 'default'}
            size="icon-xs"
            onClick={() => setIsPlaying(isPlaying ? false : true)}
          >
            {isPlaying ? <Pause className="size-3" /> : <Play className="size-3" />}
          </Button>
        </div>
      </div>

      <svg ref={svgRef} className="w-full overflow-visible" />

      <p className="text-xs text-muted-foreground leading-relaxed">
        Each domino represents a step in the induction proof. When a domino falls, it pushes the next — this is the chain reaction of induction.
        {currentProof?.type === 'strong' && (
          <span> For strong induction, multiple dominoes support the next case.</span>
        )}
      </p>
    </div>
  )
}
