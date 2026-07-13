import { useState, useEffect, useRef, useCallback } from 'react'
import * as d3 from 'd3'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { permutation, combination } from '@/modules/combinatorics/engine'
import { ArrowRightLeft, Shuffle } from 'lucide-react'

const LETTERS = 'ABCDEFGHIJ'.split('')

function generatePermutations(items: string[], r: number): string[][] {
  const result: string[][] = []
  function backtrack(path: string[], available: string[]) {
    if (path.length === r) {
      result.push([...path])
      return
    }
    for (let i = 0; i < available.length; i++) {
      path.push(available[i])
      backtrack(path, [...available.slice(0, i), ...available.slice(i + 1)])
      path.pop()
    }
  }
  backtrack([], items)
  return result
}

function generateCombinations(items: string[], r: number): string[][] {
  const result: string[][] = []
  function backtrack(start: number, path: string[]) {
    if (path.length === r) {
      result.push([...path])
      return
    }
    for (let i = start; i < items.length; i++) {
      path.push(items[i])
      backtrack(i + 1, path)
      path.pop()
    }
  }
  backtrack(0, [])
  return result
}

export default function Visualization() {
  const [n, setN] = useState(4)
  const [r, setR] = useState(3)
  const [mode, setMode] = useState<'permutation' | 'combination'>('permutation')
  const [currentIdx, setCurrentIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const letters = LETTERS.slice(0, n)
  const arrangements = mode === 'permutation'
    ? generatePermutations(letters, r)
    : generateCombinations(letters, r)

  useEffect(() => {
    setCurrentIdx(0)
    setPlaying(false)
  }, [n, mode])

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setCurrentIdx((prev) => {
          const next = prev + 1
          if (next >= arrangements.length) {
            setPlaying(false)
            return prev
          }
          return next
        })
      }, 600)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [playing, arrangements.length])

  const drawArrangement = useCallback(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 400
    const height = 120
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const current = arrangements[currentIdx]
    if (!current) return

    const ballRadius = 22
    const spacing = 52
    const startX = width / 2 - ((current.length - 1) * spacing) / 2
    const y = 50

    const g = svg.append('g')

    g.append('text')
      .attr('x', width / 2)
      .attr('y', 16)
      .attr('text-anchor', 'middle')
      .attr('font-size', '11')
      .attr('fill', '#94a3b8')
      .text(`Arrangement ${currentIdx + 1} of ${arrangements.length}`)

    current.forEach((letter, i) => {
      const cx = startX + i * spacing

      const ballG = g.append('g')
        .attr('transform', `translate(${cx}, ${y})`)
        .style('opacity', 0)

      ballG.append('circle')
        .attr('r', ballRadius)
        .attr('fill', mode === 'permutation' ? '#059669' : '#0284c7')
        .attr('fill-opacity', 0.2)
        .attr('stroke', mode === 'permutation' ? '#059669' : '#0284c7')
        .attr('stroke-width', 1.5)

      ballG.append('text')
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('font-size', '14')
        .attr('font-weight', '600')
        .attr('fill', mode === 'permutation' ? '#059669' : '#0284c7')
        .text(letter)

      ballG
        .transition()
        .duration(300)
        .delay(i * 60)
        .style('opacity', 1)
        .attr('transform', `translate(${cx}, ${y})`)
    })

    if (mode === 'combination') {
      g.append('text')
        .attr('x', width / 2)
        .attr('y', height - 8)
        .attr('text-anchor', 'middle')
        .attr('font-size', '10')
        .attr('fill', '#94a3b8')
        .text('Order doesn\'t matter — only the set of selected items')
    } else {
      g.append('text')
        .attr('x', width / 2)
        .attr('y', height - 8)
        .attr('text-anchor', 'middle')
        .attr('font-size', '10')
        .attr('fill', '#94a3b8')
        .text('Order matters — different orderings are distinct arrangements')
    }
  }, [arrangements, currentIdx, mode])

  useEffect(() => {
    drawArrangement()
  }, [drawArrangement])

  const permCount = permutation(n, r)
  const combCount = combination(n, r)

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Shuffle className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Permutation vs Combination
        </h2>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <Button
          variant={mode === 'permutation' ? 'default' : 'outline'}
          size="xs"
          onClick={() => { setMode('permutation'); setCurrentIdx(0) }}
        >
          Permutation
        </Button>
        <Button
          variant={mode === 'combination' ? 'default' : 'outline'}
          size="xs"
          onClick={() => { setMode('combination'); setCurrentIdx(0) }}
        >
          Combination
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">n (items)</label>
          <Input
            type="number"
            min={1}
            max={10}
            value={n}
            onChange={(e) => setN(Math.min(10, Math.max(1, parseInt(e.target.value, 10) || 1)))}
            className="h-8 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">r (pick)</label>
          <Input
            type="number"
            min={1}
            max={n}
            value={r}
            onChange={(e) => setR(Math.min(n, Math.max(1, parseInt(e.target.value, 10) || 1)))}
            className="h-8 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Badge variant="outline" className="text-xs font-mono">
          {mode === 'permutation' ? 'P' : 'C'}({n},{r}) = {mode === 'permutation' ? permCount.toLocaleString() : combCount.toLocaleString()}
        </Badge>
        {mode === 'permutation' && combCount !== permCount && (
          <>
            <ArrowRightLeft className="size-3 text-muted-foreground" />
            <Badge variant="secondary" className="text-xs font-mono">
              C({n},{r}) = {combCount.toLocaleString()} (unordered)
            </Badge>
          </>
        )}
      </div>

      <svg ref={svgRef} className="w-full" style={{ maxHeight: 120 }} />

      <div className="mt-3 flex items-center gap-2">
        <Button
          variant="outline"
          size="xs"
          onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
          disabled={currentIdx === 0}
        >
          Prev
        </Button>
        <Button
          variant={playing ? 'destructive' : 'default'}
          size="xs"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? 'Stop' : 'Play'}
        </Button>
        <Button
          variant="outline"
          size="xs"
          onClick={() => setCurrentIdx((prev) => Math.min(arrangements.length - 1, prev + 1))}
          disabled={currentIdx >= arrangements.length - 1}
        >
          Next
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap gap-1">
        {arrangements.map((arr, i) => (
          <button
            key={i}
            onClick={() => { setCurrentIdx(i); setPlaying(false) }}
            className={`rounded border px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
              i === currentIdx
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                : 'border-border text-muted-foreground hover:border-emerald-300'
            }`}
          >
            {arr.join('')}
          </button>
        ))}
      </div>
    </div>
  )
}
