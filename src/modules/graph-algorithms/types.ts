export type Edge = [number, number, number]

export type DijkstraResult = {
  distances: number[]
  previous: number[]
  path: number[][]
}

export type PrimResult = {
  edges: Edge[]
  totalWeight: number
}

export type KruskalResult = {
  edges: Edge[]
  totalWeight: number
}

export type AlgorithmStep = {
  description: string
  highlightedNodes: number[]
  highlightedEdges: Edge[]
  distances: number[]
  current: number
}
