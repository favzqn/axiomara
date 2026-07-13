import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { BookOpen } from 'lucide-react'

export interface TheoryTopic {
  id: string
  title: string
  simple: string
  analogy?: string
  detail: React.ReactNode
  notation?: React.ReactNode
  insight?: string
}

interface TheorySectionProps {
  topics: TheoryTopic[]
}

export default function TheorySection({ topics }: TheorySectionProps) {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <BookOpen className="size-4 text-emerald-700 dark:text-emerald-300" />
        <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground">
          Theory
        </h2>
        <span className="text-xs text-muted-foreground ml-1">Learn the concepts</span>
      </div>
      <Accordion type="multiple" className="px-5">
        {topics.map((t) => (
          <AccordionItem key={t.id} value={t.id}>
            <AccordionTrigger className="text-sm font-medium text-foreground py-3">
              {t.title}
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pb-2">
                <div>
                  <p className="text-sm text-foreground leading-relaxed">{t.simple}</p>
                </div>

                {t.analogy && (
                  <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-800 dark:bg-amber-950">
                    <span className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-wide">Think of it this way</span>
                    <p className="mt-1 text-sm text-amber-900 dark:text-amber-100 leading-relaxed">{t.analogy}</p>
                  </div>
                )}

                {t.notation && (
                  <div className="rounded-md border border-border bg-background px-4 py-3">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Notation</span>
                    <div className="mt-2 text-sm">{t.notation}</div>
                  </div>
                )}

                {t.detail && (
                  <div className="text-sm text-foreground leading-relaxed space-y-2">
                    {t.detail}
                  </div>
                )}

                {t.insight && (
                  <div className="rounded-md border border-border bg-muted px-4 py-3">
                    <span className="text-xs font-semibold text-foreground uppercase tracking-wide">Key insight</span>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{t.insight}</p>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
