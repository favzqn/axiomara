import type {
  FunctionElement,
  MathFunction,
  PropertyResult,
} from './types'

export function createFunction(
  name: string,
  domain: FunctionElement[],
  codomain: FunctionElement[],
  mappingPairs: [FunctionElement, FunctionElement][],
): MathFunction {
  return {
    id: crypto.randomUUID(),
    name,
    domain: [...new Set(domain)],
    codomain: [...new Set(codomain)],
    mappings: mappingPairs.map(([from, to]) => ({ from, to })),
  }
}

export function getRange(fn: MathFunction): FunctionElement[] {
  return [...new Set(fn.mappings.map((m) => m.to))]
}

export function isInjective(fn: MathFunction): boolean {
  const targets = fn.mappings.map((m) => m.to)
  return targets.length === new Set(targets).size
}

export function isSurjective(fn: MathFunction): boolean {
  const range = getRange(fn)
  const codomainSet = new Set(fn.codomain.map(String))
  const rangeSet = new Set(range.map(String))
  if (rangeSet.size !== codomainSet.size) return false
  for (const r of rangeSet) {
    if (!codomainSet.has(r)) return false
  }
  return true
}

export function isBijective(fn: MathFunction): boolean {
  return isInjective(fn) && isSurjective(fn)
}

export function checkAllProperties(fn: MathFunction): PropertyResult[] {
  const inj = isInjective(fn)
  const sur = isSurjective(fn)
  const range = getRange(fn)

  const injResult: PropertyResult = {
    property: 'injective',
    holds: inj,
    explanation: inj
      ? 'Every element in the codomain is mapped to by at most one element in the domain.'
      : (() => {
          const seen = new Map<FunctionElement, FunctionElement[]>()
          for (const m of fn.mappings) {
            const list = seen.get(m.to) || []
            list.push(m.from)
            seen.set(m.to, list)
          }
          const collisions = [...seen.entries()].filter(([, v]) => v.length > 1)
          return `Not injective: ${collisions.map(([t, s]) => `${s.join(', ')} both map to ${t}`).join('; ')}.`
        })(),
  }

  const surResult: PropertyResult = {
    property: 'surjective',
    holds: sur,
    explanation: sur
      ? 'Every element in the codomain is the image of at least one domain element.'
      : (() => {
          const rangeSet = new Set(range.map(String))
          const missing = fn.codomain.filter((c) => !rangeSet.has(String(c)))
          return `Not surjective: ${missing.join(', ')} in the codomain have no pre-image.`
        })(),
  }

  const bijResult: PropertyResult = {
    property: 'bijective',
    holds: inj && sur,
    explanation: inj && sur
      ? 'The function is both injective and surjective — a perfect one-to-one correspondence.'
      : `Not bijective: requires both injective and surjective properties. ${!inj ? 'Fails injectivity.' : 'Fails surjectivity.'}`,
  }

  return [injResult, surResult, bijResult]
}

export function composeFunctions(f: MathFunction, g: MathFunction): MathFunction | null {
  const fMap = new Map(f.mappings.map((m) => [String(m.from), m.to]))
  const gMap = new Map(g.mappings.map((m) => [String(m.from), m.to]))

  const pairs: [FunctionElement, FunctionElement][] = []
  for (const x of f.domain) {
    const fx = fMap.get(String(x))
    if (fx === undefined) continue
    const gfx = gMap.get(String(fx))
    if (gfx === undefined) continue
    pairs.push([x, gfx])
  }

  return {
    id: crypto.randomUUID(),
    name: `${g.name} ∘ ${f.name}`,
    domain: f.domain,
    codomain: g.codomain,
    mappings: pairs.map(([from, to]) => ({ from, to })),
  }
}

export function inverseFunction(fn: MathFunction): MathFunction | null {
  if (!isBijective(fn)) return null

  return {
    id: crypto.randomUUID(),
    name: `${fn.name}⁻¹`,
    domain: fn.codomain,
    codomain: fn.domain,
    mappings: fn.mappings.map((m) => ({ from: m.to, to: m.from })),
  }
}

function escapeLatex(s: FunctionElement): string {
  const str = String(s)
  return str.replace(/([_*&%#{}])/g, '\\$1')
}

export function toLatex(fn: MathFunction): string {
  const pairs = fn.mappings
    .map((m) => `${escapeLatex(m.from)} \\mapsto ${escapeLatex(m.to)}`)
    .join(', \\; ')
  const domain = fn.domain.map(escapeLatex).join(', ')
  const codomain = fn.codomain.map(escapeLatex).join(', ')
  return `${fn.name}: \\{${domain}\\} \\to \\{${codomain}\\}, \\quad ${pairs}`
}

export function mappingDiagramToLatex(fn: MathFunction): string {
  const lines = fn.mappings.map(
    (m) => `${escapeLatex(m.from)} &\\longmapsto& ${escapeLatex(m.to)}`,
  )
  return `\\begin{array}{rcl}${lines.join(' \\\\ ')}\\end{array}`
}
