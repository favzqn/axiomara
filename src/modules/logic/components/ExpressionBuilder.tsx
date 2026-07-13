import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLogicStore } from '@/modules/logic/store'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

const operatorButtons = [
  { label: '∧', insert: '∧', title: 'AND' },
  { label: '∨', insert: '∨', title: 'OR' },
  { label: '¬', insert: '¬', title: 'NOT' },
  { label: '⊕', insert: '⊕', title: 'XOR' },
  { label: '→', insert: '→', title: 'Implication' },
  { label: '↔', insert: '↔', title: 'Biconditional' },
  { label: '(', insert: '(', title: 'Open paren' },
  { label: ')', insert: ')', title: 'Close paren' },
]

const variableButtons = ['P', 'Q', 'R', 'S']

export default function ExpressionBuilder() {
  const { expression, parsedExpr, error, setExpression, parse, generateTable } = useLogicStore()

  useEffect(() => {
    parse()
  }, [expression, parse])

  const insert = (text: string) => {
    setExpression(expression + text)
  }

  const generate = () => {
    parse()
    generateTable()
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Expression Builder</h3>

      <div className="flex flex-wrap gap-1">
        {variableButtons.map((v) => (
          <Button key={v} variant="outline" size="xs" onClick={() => insert(v)}>
            {v}
          </Button>
        ))}
        <span className="mx-1 self-center text-border">|</span>
        {operatorButtons.map((op) => (
          <Button key={op.label} variant="outline" size="xs" onClick={() => insert(op.insert)} title={op.title}>
            {op.label}
          </Button>
        ))}
      </div>

      <Input
        placeholder="e.g. (P ∧ Q) → R"
        value={expression}
        onChange={(e) => setExpression(e.target.value)}
        className="h-9 font-mono text-sm"
      />

      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}

      {parsedExpr && (
        <div className="rounded-md border border-border bg-background px-3 py-2">
          <span className="text-xs text-muted-foreground">Parsed: </span>
          <KaTeXRenderer math={exprToLatex(parsedExpr)} className="text-sm" />
        </div>
      )}

      <Button onClick={generate} size="sm" className="w-full" disabled={!parsedExpr}>
        Generate Truth Table
      </Button>
    </div>
  )
}

function exprToLatex(expr: import('@/modules/logic/types').ExprNode): string {
  switch (expr.type) {
    case 'var': return expr.name
    case 'neg': {
      const inner = expr.child.type === 'op' ? `(${exprToLatex(expr.child)})` : exprToLatex(expr.child)
      return `\\neg ${inner}`
    }
    case 'op': {
      const l = exprToLatex(expr.left)
      const r = exprToLatex(expr.right)
      const opMap: Record<string, string> = {
        AND: '\\land',
        OR: '\\lor',
        XOR: '\\oplus',
        IMPLIES: '\\rightarrow',
        BICONDITIONAL: '\\leftrightarrow',
        NOT: '\\neg',
      }
      return `(${l} ${opMap[expr.op]} ${r})`
    }
  }
}
