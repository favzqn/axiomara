import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Lightbulb } from 'lucide-react'
import { generateExamples } from '@/modules/pigeonhole/engine'

export default function ExampleProblems() {
  const [examples, setExamples] = useState<ReturnType<typeof generateExamples>>([])
  const [revealed, setRevealed] = useState<Set<number>>(new Set())

  useEffect(() => {
    setExamples(generateExamples())
  }, [])

  const toggleReveal = (idx: number) => {
    setRevealed((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Classic Problems
        </h2>
      </div>

      <div className="space-y-3">
        {examples.map((ex, i) => (
          <div key={i} className="rounded-md border border-border bg-background px-4 py-3">
            <p className="text-sm font-medium text-foreground">{ex.problem}</p>
            <Button variant="ghost" size="xs" className="mt-2" onClick={() => toggleReveal(i)}>
              {revealed.has(i) ? 'Hide Solution' : 'Show Solution'}
            </Button>
            {revealed.has(i) && (
              <div className="mt-2 space-y-1">
                <p className="text-xs text-foreground leading-relaxed">{ex.solution}</p>
                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  Answer: {ex.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
