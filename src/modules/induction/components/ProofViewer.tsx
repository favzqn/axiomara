import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Check, ArrowRight } from 'lucide-react'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'
import type { InductionProof } from '../types'

interface ProofViewerProps {
  proof: InductionProof
}

const steps = ['baseCase', 'inductiveHypothesis', 'inductiveStep', 'conclusion'] as const

const stepColors: Record<string, string> = {
  baseCase: 'border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950',
  inductiveHypothesis: 'border-blue-300 bg-blue-50 dark:border-blue-700 dark:bg-blue-950',
  inductiveStep: 'border-violet-300 bg-violet-50 dark:border-violet-700 dark:bg-violet-950',
  conclusion: 'border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950',
}

const stepIcons: Record<string, string> = {
  baseCase: 'text-emerald-600 dark:text-emerald-400',
  inductiveHypothesis: 'text-blue-600 dark:text-blue-400',
  inductiveStep: 'text-violet-600 dark:text-violet-400',
  conclusion: 'text-amber-600 dark:text-amber-400',
}

export default function ProofViewer({ proof }: ProofViewerProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set([0]))

  const toggleExpand = (index: number) => {
    setExpandedSteps((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const goTo = (index: number) => {
    setCurrentStep(index)
    setExpandedSteps((prev) => new Set(prev).add(index))
  }

  const isLast = currentStep === steps.length - 1

  return (
    <div className="space-y-4">
      <div className="rounded-md border border-border bg-background px-4 py-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Statement to prove
        </span>
        <div className="mt-2">
          <KaTeXRenderer math={proof.statement} display />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          Step {currentStep + 1} of {steps.length}
        </span>
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`size-2 rounded-full transition-colors ${
                i === currentStep
                  ? 'bg-primary'
                  : i < currentStep
                    ? 'bg-primary/50'
                    : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {steps.map((key, index) => {
          const step = proof[key]
          const isActive = index === currentStep
          const isExpanded = expandedSteps.has(index)
          const isPast = index < currentStep

          return (
            <div
              key={key}
              className={`rounded-lg border-2 transition-all ${
                isActive
                  ? stepColors[key]
                  : isPast
                    ? 'border-border/50 bg-muted/30'
                    : 'border-border bg-card'
              } ${isActive ? 'ring-2 ring-primary/20' : ''}`}
            >
              <button
                onClick={() => {
                  goTo(index)
                  toggleExpand(index)
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left"
              >
                <span className={`shrink-0 ${stepIcons[key]}`}>
                  {isPast ? (
                    <Check className="size-4" />
                  ) : isActive ? (
                    <ArrowRight className="size-4" />
                  ) : (
                    <span className="inline-block size-4 rounded-full border-2 border-muted-foreground/30" />
                  )}
                </span>
                <div className="flex-1 min-w-0">
                  <span
                    className={`text-sm font-medium ${
                      isActive ? 'text-foreground' : isPast ? 'text-foreground/70' : 'text-muted-foreground'
                    }`}
                  >
                    {step.label}
                  </span>
                  <p
                    className={`text-xs mt-0.5 ${
                      isActive ? 'text-foreground/80' : 'text-muted-foreground/70'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {isExpanded ? '−' : '+'}
                </span>
              </button>

              {isExpanded && (
                <div className="border-t border-border/50 px-4 py-3 space-y-3">
                  {step.formula && (
                    <div className="rounded-md bg-background/80 px-3 py-2">
                      <KaTeXRenderer math={step.formula} display />
                    </div>
                  )}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.explanation}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between pt-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => goTo(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
        >
          <ChevronLeft className="size-4 mr-1" />
          Previous
        </Button>
        <Button
          size="sm"
          onClick={() => goTo(Math.min(steps.length - 1, currentStep + 1))}
          disabled={isLast}
        >
          Next
          <ChevronRight className="size-4 ml-1" />
        </Button>
      </div>
    </div>
  )
}
