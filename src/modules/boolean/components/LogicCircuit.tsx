import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { Input } from '@/components/ui/input'
import { parseBoolExpr, getVariables } from '@/modules/boolean/simplifier'
import type { BoolExpr } from '@/modules/boolean/types'

type GateType = 'AND' | 'OR' | 'NOT' | 'INPUT' | 'OUTPUT'

interface Gate {
  id: string
  type: GateType
  x: number
  y: number
  label: string
}

interface Wire {
  from: string
  to: string
}

let gateId = 0

function astToCircuit(expr: BoolExpr, gates: Gate[], wires: Wire[]): string {
  switch (expr.type) {
    case 'var': {
      if (expr.complement) {
        const notId = `not-${gateId++}`
        gates.push({ id: notId, type: 'NOT', x: 0, y: 0, label: `NOT` })
        wires.push({ from: `in-${expr.name}`, to: notId })
        return notId
      }
      return `in-${expr.name}`
    }
    case 'and': {
      const leftId = astToCircuit(expr.left, gates, wires)
      const rightId = astToCircuit(expr.right, gates, wires)
      const andId = `and-${gateId++}`
      gates.push({ id: andId, type: 'AND', x: 0, y: 0, label: 'AND' })
      wires.push({ from: leftId, to: andId })
      wires.push({ from: rightId, to: andId })
      return andId
    }
    case 'or': {
      const leftId = astToCircuit(expr.left, gates, wires)
      const rightId = astToCircuit(expr.right, gates, wires)
      const orId = `or-${gateId++}`
      gates.push({ id: orId, type: 'OR', x: 0, y: 0, label: 'OR' })
      wires.push({ from: leftId, to: orId })
      wires.push({ from: rightId, to: orId })
      return orId
    }
  }
}

function layoutCircuit(gates: Gate[], wires: Wire[]): { gates: Gate[]; wires: Wire[] } {
  const inputGates = gates.filter((g) => g.type === 'INPUT')
  const outputGates = gates.filter((g) => g.type === 'OUTPUT')
  const logicGates = gates.filter((g) => g.type !== 'INPUT' && g.type !== 'OUTPUT')

  if (logicGates.length === 0 && outputGates.length === 0) {
    return { gates, wires }
  }

  const inputSpacing = Math.min(50, 200 / Math.max(inputGates.length, 1))
  const startY = 150 - ((inputGates.length - 1) * inputSpacing) / 2
  inputGates.forEach((g, i) => {
    g.x = 30
    g.y = startY + i * inputSpacing
  })

  const deps = new Map<string, number>()
  const getDepth = (id: string): number => {
    if (deps.has(id)) return deps.get(id)!
    if (id.startsWith('in-')) { deps.set(id, 0); return 0 }
    const gate = gates.find((g) => g.id === id)
    if (!gate) { deps.set(id, 0); return 0 }
    const incoming = wires.filter((w) => w.to === id).map((w) => w.from)
    const depth = incoming.length > 0 ? Math.max(...incoming.map(getDepth)) + 1 : 1
    deps.set(id, depth)
    return depth
  }

  for (const g of logicGates) {
    getDepth(g.id)
  }
  for (const g of outputGates) {
    getDepth(g.id)
  }

  const maxDepth = Math.max(1, ...logicGates.map((g) => deps.get(g.id) ?? 0), ...outputGates.map((g) => deps.get(g.id) ?? 0))

  const layers = new Map<number, Gate[]>()
  for (const g of [...logicGates, ...outputGates]) {
    const depth = deps.get(g.id) ?? 0
    if (!layers.has(depth)) layers.set(depth, [])
    layers.get(depth)!.push(g)
  }

  const layerSpacing = Math.min(180, 440 / (maxDepth + 1))
  for (const [depth, layer] of layers) {
    const x = 30 + layerSpacing * depth
    const ySpacing = Math.min(50, 200 / Math.max(layer.length, 1))
    const yStart = 150 - ((layer.length - 1) * ySpacing) / 2
    layer.forEach((g, i) => {
      g.x = x
      g.y = yStart + i * ySpacing
    })
  }

  return { gates, wires }
}

function buildCircuitFromExpr(expr: string): { gates: Gate[]; wires: Wire[] } {
  gateId = 0
  try {
    const ast = parseBoolExpr(expr)
    const allVars = getVariables(ast)

    const gates: Gate[] = []
    const wires: Wire[] = []

    const sortedInputs = [...allVars].sort()
    sortedInputs.forEach((v) => {
      gates.push({ id: `in-${v}`, type: 'INPUT', x: 30, y: 0, label: v })
    })

    const rootId = astToCircuit(ast, gates, wires)

    const outGate: Gate = { id: 'out', type: 'OUTPUT', x: 0, y: 0, label: 'OUT' }
    gates.push(outGate)
    wires.push({ from: rootId, to: 'out' })

    return layoutCircuit(gates, wires)
  } catch {
    return { gates: [], wires: [] }
  }
}

export default function LogicCircuit() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [exprInput, setExprInput] = useState('')

  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    if (!exprInput.trim()) {
      svg.attr('viewBox', '0 0 520 300')
      svg.append('text')
        .attr('x', 260)
        .attr('y', 150)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '14')
        .text('Enter a Boolean expression to see the circuit')
      return
    }

    const { gates, wires } = buildCircuitFromExpr(exprInput)
    if (gates.length === 0) {
      svg.attr('viewBox', '0 0 520 300')
      svg.append('text')
        .attr('x', 260)
        .attr('y', 150)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '14')
        .text('Could not parse expression. Use A-D variables with + (OR), adjacency (AND), \' (NOT)')
      return
    }

    const padX = 60
    const allX = gates.map((g) => g.x)
    const allY = gates.map((g) => g.y)
    const minX = Math.min(...allX) - padX
    const maxX = Math.max(...allX) + padX
    const minY = Math.min(...allY) - 30
    const maxY = Math.max(...allY) + 30
    const w = maxX - minX
    const h = maxY - minY

    svg.attr('viewBox', `${minX} ${minY} ${w} ${h}`)

    const defs = svg.append('defs')
    defs.append('marker')
      .attr('id', 'wire-arrow')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 8)
      .attr('refY', 0)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-4L10,0L0,4')
      .attr('fill', '#94a3b8')

    wires.forEach((w) => {
      const from = gates.find((g) => g.id === w.from)!
      const to = gates.find((g) => g.id === w.to)!
      if (!from || !to) return
      const startX = from.x + (from.type === 'INPUT' ? 30 : 28)
      const endX = to.x - (to.type === 'OUTPUT' ? 15 : 28)
      const midX = (startX + endX) / 2

      svg.append('path')
        .attr('d', `M${startX},${from.y} C${midX},${from.y} ${midX},${to.y} ${endX},${to.y}`)
        .attr('fill', 'none')
        .attr('stroke', '#94a3b8')
        .attr('stroke-width', 1.5)
        .attr('marker-end', 'url(#wire-arrow)')
    })

    const gateColors: Record<GateType, { fill: string; stroke: string; text: string }> = {
      INPUT: { fill: '#ecfdf5', stroke: '#059669', text: '#059669' },
      AND: { fill: '#f0f9ff', stroke: '#2563eb', text: '#2563eb' },
      OR: { fill: '#fefce8', stroke: '#ca8a04', text: '#ca8a04' },
      NOT: { fill: '#fef2f2', stroke: '#dc2626', text: '#dc2626' },
      OUTPUT: { fill: '#f0fdf4', stroke: '#16a34a', text: '#16a34a' },
    }

    gates.forEach((g) => {
      const colors = gateColors[g.type]
      const group = svg.append('g').attr('transform', `translate(${g.x}, ${g.y})`)

      if (g.type === 'INPUT' || g.type === 'OUTPUT') {
        group.append('rect')
          .attr('x', -18).attr('y', -14).attr('width', 36).attr('height', 28)
          .attr('rx', 4)
          .attr('fill', colors.fill).attr('stroke', colors.stroke).attr('stroke-width', 1.5)
        group.append('text')
          .attr('x', 0).attr('y', 1)
          .attr('text-anchor', 'middle').attr('dominant-baseline', 'middle')
          .attr('font-size', '12').attr('font-weight', '700').attr('font-family', 'monospace')
          .attr('fill', colors.text)
          .text(g.label)
      } else {
        const w = g.type === 'NOT' ? 36 : 44
        const h = 28
        group.append('rect')
          .attr('x', -w / 2).attr('y', -h / 2).attr('width', w).attr('height', h)
          .attr('rx', 4)
          .attr('fill', colors.fill).attr('stroke', colors.stroke).attr('stroke-width', 1.5)
        group.append('text')
          .attr('x', 0).attr('y', 1)
          .attr('text-anchor', 'middle').attr('dominant-baseline', 'middle')
          .attr('font-size', '11').attr('font-weight', '600').attr('font-family', 'monospace')
          .attr('fill', colors.text)
          .text(g.type)
      }
    })
  }, [exprInput])

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-3 text-sm font-semibold text-foreground uppercase tracking-wide">Logic Circuit</h3>
      <p className="mb-2 text-xs text-muted-foreground">
        Use A–D variables, + for OR, adjacency for AND, ' for NOT. Example: AB + C' or (A+B)C
      </p>
      <div className="flex gap-2 mb-3">
        <Input
          placeholder="e.g. AB + C'"
          value={exprInput}
          onChange={(e) => setExprInput(e.target.value)}
          className="h-9 font-mono text-sm"
        />
      </div>
      <svg ref={svgRef} className="w-full" style={{ maxHeight: 300 }} />
    </div>
  )
}
