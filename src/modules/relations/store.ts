import { create } from 'zustand'
import type { Relation, RelationElement, OrderedPair, RelationMatrix, PropertyResult } from './types'
import {
  createRelation,
  toMatrix,
  checkAllProperties,
  composeRelation,
  inverseRelation,
} from './engine'

function parsePairs(input: string): OrderedPair[] {
  const cleaned = input.replace(/\s/g, '')
  const matches = cleaned.match(/\(([^)]+)\)/g)
  if (!matches) return []
  return matches.map((m) => {
    const inner = m.slice(1, -1).split(',')
    if (inner.length !== 2) throw new Error(`Invalid pair: ${m}`)
    return [inner[0].trim(), inner[1].trim()] as OrderedPair
  })
}

function parseUniverse(input: string): RelationElement[] {
  return input
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

type RelationsState = {
  universe: string
  pairs: string
  relation: Relation | null
  matrix: RelationMatrix | null
  properties: PropertyResult[]
  compositionR: string
  composedRelation: Relation | null
  inverseRel: Relation | null
  error: string | null
  setUniverse: (u: string) => void
  setPairs: (p: string) => void
  buildRelation: () => void
  checkProperties: () => void
  compose: () => void
  invert: () => void
}

export const useRelationsStore = create<RelationsState>((set, get) => ({
  universe: '1, 2, 3',
  pairs: '',
  relation: null,
  matrix: null,
  properties: [],
  compositionR: '',
  composedRelation: null,
  inverseRel: null,
  error: null,
  setUniverse: (u) => set({ universe: u, error: null }),
  setPairs: (p) => set({ pairs: p, error: null }),
  buildRelation: () => {
    const { universe, pairs } = get()
    try {
      const u = parseUniverse(universe)
      if (u.length === 0) throw new Error('Universe is empty')
      const p = parsePairs(pairs)
      if (p.length === 0) throw new Error('No valid pairs found')
      const rel = createRelation('R', p, u)
      const mat = toMatrix(rel, u)
      const props = checkAllProperties(mat)
      set({ relation: rel, matrix: mat, properties: props, inverseRel: null, composedRelation: null, error: null })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Invalid input' })
    }
  },
  checkProperties: () => {
    const { matrix } = get()
    if (!matrix) return
    set({ properties: checkAllProperties(matrix) })
  },
  compose: () => {
    const { relation, compositionR, universe } = get()
    if (!relation) return
    try {
      const u = parseUniverse(universe)
      const p = parsePairs(compositionR)
      if (p.length === 0) throw new Error('No valid pairs for S')
      const S = createRelation('S', p, u)
      const composed = composeRelation(relation, S, u)
      set({ composedRelation: composed, error: null })
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Composition error' })
    }
  },
  invert: () => {
    const { relation } = get()
    if (!relation) return
    set({ inverseRel: inverseRelation(relation) })
  },
}))
