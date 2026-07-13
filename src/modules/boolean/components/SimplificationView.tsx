import { useBoolStore } from '@/modules/boolean/store'

export default function SimplificationView() {
  const { simplification } = useBoolStore()

  if (simplification.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">
          Simplification Steps
        </h3>
        <p className="text-sm text-muted-foreground">Enter an expression and click Simplify.</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-3 text-sm font-semibold text-foreground uppercase tracking-wide">
        Simplification Steps
      </h3>
      <div className="space-y-1.5">
        {simplification.map((step, i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-md border border-border bg-background px-3 py-2"
          >
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-mono text-xs text-foreground break-all">{step.to}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{step.law}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
