import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useInductionStore } from '../store'
import type { InductionType, SumFormula } from '../types'

const typeOptions: { value: InductionType; label: string; desc: string }[] = [
  { value: 'simple', label: 'Simple Induction', desc: 'Base case + P(k) → P(k+1)' },
  { value: 'strong', label: 'Strong Induction', desc: 'Base case + P(1)∧…∧P(k) → P(k+1)' },
  { value: 'extended', label: 'Extended Induction', desc: 'Start from any n₀, not just 1' },
]

const formulaOptions: { value: SumFormula; label: string; latex: string }[] = [
  { value: 'oddSum', label: 'Sum of odd numbers', latex: '\\sum(2i-1) = n^2' },
  { value: 'geometricSum', label: 'Geometric sum', latex: '\\sum 2^i = 2^{n+1}-1' },
  { value: 'factorialSum', label: 'Factorial sum', latex: '\\sum i\\cdot i! = (n+1)!-1' },
  { value: 'divisibility', label: 'Divisibility', latex: '6 \\mid n^3 - n' },
]

export default function FormulaSelector() {
  const {
    selectedType,
    selectedFormula,
    customFormula,
    useCustom,
    setSelectedType,
    setSelectedFormula,
    setCustomFormula,
    generateProof,
  } = useInductionStore()

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-medium text-foreground">Induction Type</label>
        <div className="flex flex-col gap-2 mt-2">
          {typeOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSelectedType(opt.value)}
              className={`flex items-start gap-3 rounded-md border px-4 py-2.5 text-left transition-colors ${
                selectedType === opt.value
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:bg-muted/50'
              }`}
            >
              <span className={`mt-0.5 size-4 rounded-full border-2 shrink-0 ${
                selectedType === opt.value
                  ? 'border-primary bg-primary'
                  : 'border-muted-foreground/30'
              }`} />
              <div>
                <span className="text-sm font-medium text-foreground">{opt.label}</span>
                <p className="text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Formula</label>
        <div className="mt-2 space-y-2">
          {formulaOptions.map((opt) => (
            <label
              key={opt.value}
              className={`flex items-center gap-3 rounded-md border px-4 py-2.5 cursor-pointer transition-colors ${
                selectedFormula === opt.value && !useCustom
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:bg-muted/50'
              }`}
            >
              <input
                type="radio"
                name="formula"
                value={opt.value}
                checked={selectedFormula === opt.value && !useCustom}
                onChange={() => setSelectedFormula(opt.value)}
                className="accent-primary"
              />
              <div>
                <span className="text-sm font-medium text-foreground">{opt.label}</span>
                <span className="ml-2 text-xs text-muted-foreground font-mono">{opt.latex}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Custom Statement (Advanced)</label>
        <p className="text-xs text-muted-foreground mt-0.5 mb-2">
          Enter a custom LaTeX statement to display as the proof statement. The proof structure uses the selected formula above.
        </p>
        <Input
          type="text"
          placeholder="e.g., \\forall n \\geq 1, \; n^2 + n \\text{ is even}"
          value={customFormula}
          onChange={(e) => setCustomFormula(e.target.value)}
          className="font-mono text-sm"
        />
      </div>

      <Button onClick={generateProof} className="w-full">
        Generate Proof
      </Button>
    </div>
  )
}
