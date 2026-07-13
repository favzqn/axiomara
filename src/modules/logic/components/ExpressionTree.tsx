import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { useLogicStore } from '@/modules/logic/store'
import type { ExprNode } from '@/modules/logic/types'

interface TreeNode {
  name: string
  children?: TreeNode[]
}

function exprToTree(expr: ExprNode): TreeNode {
  switch (expr.type) {
    case 'var':
      return { name: expr.name }
    case 'neg':
      return { name: '¬', children: [exprToTree(expr.child)] }
    case 'op': {
      const opSymbols: Record<string, string> = {
        AND: '∧', OR: '∨', XOR: '⊕', IMPLIES: '→', BICONDITIONAL: '↔', NOT: '¬',
      }
      return {
        name: opSymbols[expr.op] || expr.op,
        children: [exprToTree(expr.left), exprToTree(expr.right)],
      }
    }
  }
}

export default function ExpressionTree() {
  const svgRef = useRef<SVGSVGElement>(null)
  const parsedExpr = useLogicStore((s) => s.parsedExpr)

  useEffect(() => {
    if (!svgRef.current || !parsedExpr) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = 500
    const height = 280
    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const treeData = d3.hierarchy(exprToTree(parsedExpr))
    const treeLayout = d3.tree<TreeNode>().size([width - 60, height - 60])
    treeLayout(treeData)

    const g = svg.append('g').attr('transform', 'translate(30, 30)')

    g.selectAll('path')
      .data(treeData.links())
      .join('path')
      .attr('d', (d) => {
        const sy = d.source.y ?? 0, ty = d.target.y ?? 0, sx = d.source.x ?? 0, tx = d.target.x ?? 0
        return `M${sx},${sy} C${sx},${(sy + ty) / 2} ${tx},${(sy + ty) / 2} ${tx},${ty}`
      })
      .attr('fill', 'none')
      .attr('stroke', '#e2e8f0')
      .attr('stroke-width', 1.5)

    const nodes = g.selectAll('g')
      .data(treeData.descendants())
      .join('g')
      .attr('transform', (d) => `translate(${d.x},${d.y})`)

    nodes.append('circle')
      .attr('r', 16)
      .attr('fill', (d) => d.children ? '#f0fdf4' : '#f8fafc')
      .attr('stroke', (d) => {
        const name = d.data.name
        if (['∧', '∨', '¬', '⊕', '→', '↔'].includes(name)) return '#059669'
        return '#94a3b8'
      })
      .attr('stroke-width', 1.5)

    nodes.append('text')
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'middle')
      .attr('font-size', '12')
      .attr('font-family', 'monospace')
      .attr('font-weight', '600')
      .attr('fill', (d) => {
        const name = d.data.name
        if (['∧', '∨', '¬', '⊕', '→', '↔'].includes(name)) return '#059669'
        return '#334155'
      })
      .text((d) => d.data.name)
  }, [parsedExpr])

  if (!parsedExpr) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">Expression Tree</h3>
        <p className="text-sm text-muted-foreground">Parse an expression to see its tree.</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">Expression Tree</h3>
      <svg ref={svgRef} className="w-full" style={{ maxHeight: 280 }} />
    </div>
  )
}
