import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useBoolStore } from '@/modules/boolean/store'

export default function BoolExprEditor() {
  const { expression, error, setExpression, parseAndSimplify } = useBoolStore()

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Expression Editor</h3>

      <Input
        placeholder="e.g. AB + A'C + BC"
        value={expression}
        onChange={(e) => setExpression(e.target.value)}
        className="h-9 font-mono text-sm"
      />

      <p className="text-xs text-muted-foreground">
        Variables: A, B, C, D. Operators: + (OR), adjacency (AND), ' (NOT). Parentheses for grouping.
      </p>

      {error && <p className="text-xs text-destructive">{error}</p>}

      <Button onClick={parseAndSimplify} size="sm" className="w-full" disabled={!expression.trim()}>
        Simplify
      </Button>
    </div>
  )
}
