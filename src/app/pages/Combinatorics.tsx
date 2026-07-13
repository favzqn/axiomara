import Calculator from '@/modules/combinatorics/components/Calculator'
import PascalTriangle from '@/modules/combinatorics/components/PascalTriangle'
import Visualization from '@/modules/combinatorics/components/Visualization'
import TheorySection from '@/modules/shared/TheorySection'
import { combinatoricsTheory } from '@/modules/combinatorics/theory'

export default function CombinatoricsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-foreground">Combinatorics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Counting, permutations, combinations, and the art of enumeration.
        </p>
      </div>
      <div className="mb-6">
        <TheorySection topics={combinatoricsTheory} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <Calculator />
          </div>
          <Visualization />
        </div>
        <div className="space-y-4">
          <PascalTriangle />
        </div>
      </div>
    </div>
  )
}
