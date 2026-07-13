import { useState, useEffect, useRef, useCallback } from 'react'
import * as d3 from 'd3'
import { Button } from '@/components/ui/button'
import { useRecurrenceStore } from '@/modules/recurrence/store'
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from 'lucide-react'

export default function TowerOfHanoi() {
  const { hanoiN, hanoiResult, setHanoiN, calcHanoi } = useRecurrenceStore()
  const [step, setStep] = useState(0)
  const svgRef = useRef<SVGSVGElement>(null)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    calcHanoi()
    setStep(0)
  }, [hanoiN, calcHanoi])

  useEffect(() => {
    setStep(0)
    setPlaying(false)
  }, [hanoiResult])

  const draw = useCallback(() => {
    if (!svgRef.current || !hanoiResult) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 440
    const height = 200
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const pegs = [
      { x: 80, label: 'Peg 1' },
      { x: 220, label: 'Peg 2' },
      { x: 360, label: 'Peg 3' },
    ]

    const baseY = 170
    const pegHeight = 120

    const pegState: number[][] = [[], [], []]

    for (let i = hanoiN; i >= 1; i--) {
      pegState[0].push(i)
    }

    const maxDisk = hanoiN
    for (let m = 0; m < Math.min(step, hanoiResult.moves.length); m++) {
      const move = hanoiResult.moves[m]
      const fromPeg = move.from - 1
      const toPeg = move.to - 1
      const disk = pegState[fromPeg].pop()!
      pegState[toPeg].push(disk)
    }

    for (const peg of pegs) {
      svg.append('line')
        .attr('x1', peg.x)
        .attr('y1', baseY)
        .attr('x2', peg.x)
        .attr('y2', baseY - pegHeight)
        .attr('stroke', '#64748b')
        .attr('stroke-width', 3)

      svg.append('text')
        .attr('x', peg.x)
        .attr('y', baseY + 14)
        .attr('text-anchor', 'middle')
        .attr('font-size', 9)
        .attr('fill', '#94a3b8')
        .text(peg.label)
    }

    const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899']

    for (let p = 0; p < 3; p++) {
      for (let i = 0; i < pegState[p].length; i++) {
        const disk = pegState[p][i]
        const diskWidth = 20 + disk * (120 / maxDisk)
        const diskHeight = 14
        const cx = pegs[p].x
        const cy = baseY - 8 - i * (diskHeight + 2)

        svg.append('rect')
          .attr('x', cx - diskWidth / 2)
          .attr('y', cy - diskHeight)
          .attr('width', diskWidth)
          .attr('height', diskHeight)
          .attr('rx', 3)
          .attr('fill', colors[(disk - 1) % colors.length])
          .attr('fill-opacity', 0.8)
          .attr('stroke', colors[(disk - 1) % colors.length])
          .attr('stroke-width', 1)

        svg.append('text')
          .attr('x', cx)
          .attr('y', cy - diskHeight / 2 + 1)
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'central')
          .attr('font-size', 9)
          .attr('font-weight', 600)
          .attr('fill', '#fff')
          .text(disk)
      }
    }

    svg.append('text')
      .attr('x', width / 2)
      .attr('y', 14)
      .attr('text-anchor', 'middle')
      .attr('font-size', 10)
      .attr('fill', '#94a3b8')
      .text(`Move ${Math.min(step, hanoiResult.totalMoves)} of ${hanoiResult.totalMoves}`)
  }, [hanoiN, hanoiResult, step])

  useEffect(() => {
    draw()
  }, [draw])

  useEffect(() => {
    if (playing && hanoiResult) {
      timerRef.current = setInterval(() => {
        setStep((prev) => {
          if (prev >= hanoiResult.totalMoves) {
            setPlaying(false)
            return prev
          }
          return prev + 1
        })
      }, 600)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [playing, hanoiResult])

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h2 className="mb-3 text-sm font-semibold tracking-wide uppercase text-foreground">
        Tower of Hanoi
      </h2>

      <div className="mb-3">
        <label className="mb-1 block text-xs font-medium text-muted-foreground">Number of disks</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={1}
            max={7}
            value={hanoiN}
            onChange={(e) => { setHanoiN(parseInt(e.target.value, 10)); setPlaying(false) }}
            className="flex-1"
          />
          <span className="w-6 text-right text-sm font-mono text-muted-foreground">{hanoiN}</span>
        </div>
      </div>

      <svg ref={svgRef} className="w-full" style={{ maxHeight: 200 }} />

      <div className="mt-3 flex items-center gap-2">
        <Button variant="outline" size="xs" onClick={() => { setStep(0); setPlaying(false) }}>
          <RotateCcw className="size-3" />
        </Button>
        <Button variant="outline" size="xs" onClick={() => setStep((p) => Math.max(0, p - 1))} disabled={step === 0}>
          <SkipBack className="size-3" />
        </Button>
        <Button variant={playing ? 'destructive' : 'default'} size="xs" onClick={() => setPlaying(!playing)}>
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
        </Button>
        <Button variant="outline" size="xs" onClick={() => setStep((p) => Math.min(hanoiResult?.totalMoves ?? 0, p + 1))} disabled={step >= (hanoiResult?.totalMoves ?? 0)}>
          <SkipForward className="size-3" />
        </Button>
      </div>

      <p className="mt-2 text-xs text-muted-foreground">
        Total moves: {hanoiResult?.totalMoves ?? 0} = 2^{hanoiN} − 1 = {hanoiResult ? Math.pow(2, hanoiN) - 1 : 0}
      </p>
    </div>
  )
}
