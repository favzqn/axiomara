import type { DijkstraResult, PrimResult, KruskalResult, Edge } from './types'

export function dijkstra(adjMatrix: number[][], source: number): DijkstraResult {
  const n = adjMatrix.length
  const distances = new Array(n).fill(Infinity)
  const previous = new Array(n).fill(-1)
  const visited = new Array(n).fill(false)
  const path: number[][] = new Array(n).fill(null).map(() => [])

  distances[source] = 0

  for (let i = 0; i < n; i++) {
    let u = -1
    for (let v = 0; v < n; v++) {
      if (!visited[v] && (u === -1 || distances[v] < distances[u])) u = v
    }
    if (u === -1 || distances[u] === Infinity) break
    visited[u] = true

    for (let v = 0; v < n; v++) {
      if (adjMatrix[u][v] > 0 && !visited[v]) {
        const alt = distances[u] + adjMatrix[u][v]
        if (alt < distances[v]) {
          distances[v] = alt
          previous[v] = u
        }
      }
    }
  }

  for (let i = 0; i < n; i++) {
    const p: number[] = []
    let cur: number | null = i
    while (cur !== -1 && cur !== null) {
      p.unshift(cur)
      cur = previous[cur]
    }
    path[i] = p.length > 1 || (p.length === 1 && p[0] === source) ? p : []
  }

  return { distances, previous, path }
}

export function prim(adjMatrix: number[][]): PrimResult {
  const n = adjMatrix.length
  const inMST = new Array(n).fill(false)
  const key = new Array(n).fill(Infinity)
  const parent = new Array(n).fill(-1)
  const edges: Edge[] = []

  key[0] = 0

  for (let count = 0; count < n; count++) {
    let u = -1
    for (let v = 0; v < n; v++) {
      if (!inMST[v] && (u === -1 || key[v] < key[u])) u = v
    }
    if (u === -1 || key[u] === Infinity) break
    inMST[u] = true

    if (parent[u] !== -1) {
      edges.push([parent[u], u, adjMatrix[parent[u]][u]])
    }

    for (let v = 0; v < n; v++) {
      if (adjMatrix[u][v] > 0 && !inMST[v] && adjMatrix[u][v] < key[v]) {
        key[v] = adjMatrix[u][v]
        parent[v] = u
      }
    }
  }

  const totalWeight = edges.reduce((sum, e) => sum + e[2], 0)
  return { edges, totalWeight }
}

class UnionFind {
  parent: number[]
  rank: number[]
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i)
    this.rank = new Array(n).fill(0)
  }
  find(x: number): number {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x])
    return this.parent[x]
  }
  union(x: number, y: number): boolean {
    const rx = this.find(x)
    const ry = this.find(y)
    if (rx === ry) return false
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx
    else { this.parent[ry] = rx; this.rank[rx]++ }
    return true
  }
}

export function kruskal(n: number, edges: Edge[]): KruskalResult {
  const sorted = [...edges].sort((a, b) => a[2] - b[2])
  const uf = new UnionFind(n)
  const mst: Edge[] = []

  for (const edge of sorted) {
    if (uf.union(edge[0], edge[1])) {
      mst.push(edge)
      if (mst.length === n - 1) break
    }
  }

  const totalWeight = mst.reduce((sum, e) => sum + e[2], 0)
  return { edges: mst, totalWeight }
}

export function bfs(adjList: Map<number, number[]>, start: number): number[] {
  const visited = new Set<number>()
  const queue: number[] = [start]
  const order: number[] = []
  visited.add(start)

  while (queue.length > 0) {
    const node = queue.shift()!
    order.push(node)
    const neighbors = adjList.get(node) ?? []
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push(neighbor)
      }
    }
  }

  return order
}

export function dfs(adjList: Map<number, number[]>, start: number): number[] {
  const visited = new Set<number>()
  const order: number[] = []

  function visit(node: number) {
    visited.add(node)
    order.push(node)
    const neighbors = adjList.get(node) ?? []
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) visit(neighbor)
    }
  }

  visit(start)
  return order
}
