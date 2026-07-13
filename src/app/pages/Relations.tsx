import RelationBuilder from '@/modules/relations/components/RelationBuilder'
import RelationMatrix from '@/modules/relations/components/RelationMatrix'
import PropertyChecker from '@/modules/relations/components/PropertyChecker'
import Digraph from '@/modules/relations/components/Digraph'
import TheorySection from '@/modules/shared/TheorySection'
import { relationsTheory } from '@/modules/relations/theory'

export default function RelationsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Relations</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Binary relations, ordered pairs, matrices, and directed graphs.
        </p>
      </div>
      <div className="mb-6">
        <TheorySection topics={relationsTheory} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <RelationBuilder />
          </div>
          <PropertyChecker />
        </div>
        <div className="space-y-4">
          <RelationMatrix />
          <Digraph />
        </div>
      </div>
    </div>
  )
}
