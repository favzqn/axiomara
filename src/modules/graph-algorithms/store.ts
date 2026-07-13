import { create } from 'zustand'
import type { DijkstraResult, PrimResult, KruskalResult, Edge } from './types'
import { dijkstra, prim, kruskal, bfs, dfs } from './engine'

type GraphAlgorithm = 'dijkstra' | 'prim' | 'kruskal' | 'bfs' | 'dfs'

type GraphAlgorithmsState = {
  numNodes: number
  edges: Edge[]
  adjMatrix: number[][]
  adjList: Map<number, number[]>
  source: number
  selectedAlgo: GraphAlgorithm

  dijkstraResult: DijkstraResult | null
  primResult: PrimResult | null
  kruskalResult: KruskalResult | null
  bfsResult: number[]
  dfsResult: number[]

  setNumNodes: (n: number) => void
  addEdge: (from: number, to: number, weight: number) => void
  removeEdge: (index: number) => void
  clearEdges: () => void
  setSource: (s: number) => void
  setSelectedAlgo: (a: GraphAlgorithm) => void
  runAlgorithm: () => void
  buildFromEdges: () => void
}

export const useGraphAlgorithmsStore = create<GraphAlgorithmsState>((set, get) => ({
  numNodes: 5,
  edges: [
    [0, 1, 4],
    [0, 2, 1],
    [1, 3, 1],
    [2, 1, 2],
    [2, 3, 5],
    [3, 4, 3],
  ],
  adjMatrix: [],
  adjList: new Map(),
  source: 0,
  selectedAlgo: 'dijkstra',

  dijkstraResult: null,
  primResult: null,
  kruskalResult: null,
  bfsResult: [],
  dfsResult: [],

  setNumNodes: (n) => {
    const validEdges = get().edges.filter((e) => e[0] < n && e[1] < n)
    set({ numNodes: n, edges: validEdges })
  },
  addEdge: (from, to, weight) => {
    const { edges, numNodes } = get()
    if (from >= numNodes || to >= numNodes || from < 0 || to < 0) return
    set({ edges: [...edges, [from, to, weight]] })
  },
  removeEdge: (index) => {
    const { edges } = get()
    set({ edges: edges.filter((_, i) => i !== index) })
  },
  clearEdges: () => set({ edges: [] }),
  setSource: (s) => set({ source: s }),
  setSelectedAlgo: (a) => set({ selectedAlgo: a }),

  buildFromEdges: () => {
    const { numNodes, edges } = get()
    const matrix = Array.from({ length: numNodes }, () => new Array(numNodes).fill(0))
    const adjList = new Map<number, number[]>()
    for (let i = 0; i < numNodes; i++) adjList.set(i, [])

    for (const [from, to, weight] of edges) {
      matrix[from][to] = weight
      matrix[to][from] = weight
      adjList.get(from)!.push(to)
      adjList.get(to)!.push(from)
    }

    set({ adjMatrix: matrix, adjList })
  },

  runAlgorithm: () => {
    const store = get()
    store.buildFromEdges()
    const { numNodes, edges, adjMatrix, adjList, source, selectedAlgo } = get()

    switch (selectedAlgo) {
      case 'dijkstra':
        set({ dijkstraResult: dijkstra(adjMatrix, source) })
        break
      case 'prim':
        set({ primResult: prim(adjMatrix) })
        break
      case 'kruskal':
        set({ kruskalResult: kruskal(numNodes, edges) })
        break
      case 'bfs':
        set({ bfsResult: bfs(adjList, source) })
        break
      case 'dfs':
        set({ dfsResult: dfs(adjList, source) })
        break
    }
  },
}))
