import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function PowerSetView() {
  const [input, setInput] = useState('')
  const [sets, setSets] = useState<string[][]>([])

  const generate = () => {
    const elements = input.split(',').map((e) => e.trim()).filter(Boolean)
    const result: string[][] = [[]]
    for (const el of elements) {
      const len = result.length
      for (let i = 0; i < len; i++) {
        result.push([...result[i], el])
      }
    }
    setSets(result)
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">
        Power Set Generator
      </h3>
      <div className="flex gap-2">
        <Input
          placeholder="Elements: a, b, c"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && generate()}
          className="h-9 text-sm"
        />
        <Button onClick={generate} size="sm">
          Generate
        </Button>
      </div>
      {sets.length > 0 && (
        <div className="mt-3">
          <p className="mb-2 text-xs text-muted-foreground">
            |P(A)| = 2<sup>{input.split(',').filter((e) => e.trim()).length}</sup> = {sets.length} subsets
          </p>
          <div className="flex flex-wrap gap-1.5">
            {sets.map((subset, i) => (
              <span
                key={i}
                className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-xs text-foreground"
              >
                {'{' + (subset.length === 0 ? '∅' : subset.join(', ')) + '}'}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
