import type { TheoryTopic } from '@/modules/shared/TheorySection'
import KaTeXRenderer from '@/modules/shared/KaTeXRenderer'

export const graphAlgorithmsTheory: TheoryTopic[] = [
  {
    id: 'graph-representations',
    title: 'Graph Representations',
    simple:
      'A graph can be stored as an adjacency matrix (2D array) or an adjacency list (array of lists). The matrix is faster for edge lookup; the list is more space-efficient for sparse graphs.',
    analogy:
      'An adjacency matrix is a city grid map — you can instantly check if there is a road between any two intersections. An adjacency list is a street directory — for each intersection, it lists which roads connect out.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Adjacency Matrix:</strong> A <KaTeXRenderer math="V \times V" /> matrix where{' '}
          <KaTeXRenderer math="A[i][j] = w" /> if there is an edge from i to j with weight w. Space: O(V²).
        </p>
        <p>
          <strong>Adjacency List:</strong> For each vertex, store a list of its neighbors. Space:
          O(V + E). Faster iteration over neighbors.
        </p>
        <p>
          <strong>When to use which:</strong> Dense graphs (many edges, E ≈ V²) → matrix. Sparse
          graphs (few edges, E ≈ V) → list. Most real-world graphs (social networks, road networks)
          are sparse, so adjacency lists are preferred.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\text{Matrix: } A_{ij} = \begin{cases} w_{ij} & \text{if } (i,j) \in E \\ 0 & \text{otherwise} \end{cases}" display />
        <KaTeXRenderer math="\text{List: } \text{adj}[v] = \{u : (v,u) \in E\}" display />
      </div>
    ),
    insight:
      'The choice of representation affects algorithm complexity. Dijkstra is O(V²) with a matrix and O((V+E) log V) with a list + heap.',
  },
  {
    id: 'dijkstra',
    title: "Dijkstra's Algorithm",
    simple:
      'Dijkstra finds the shortest path from a source node to all other nodes in a weighted graph with non-negative edges. It greedily picks the unvisited node with the smallest known distance.',
    analogy:
      'Dropping a stone in water: the ripples expand outward at the speed proportional to the terrain. The wavefront always reaches the nearest unvisited node first. Dijkstra tracks the "distance" of each ripple.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Algorithm:</strong> Maintain a distance array (initially ∞ except source = 0). Repeatedly:
        </p>
        <ol className="list-decimal list-inside space-y-1 mt-1 text-sm">
          <li>Pick the unvisited node u with smallest distance.</li>
          <li>Mark u as visited.</li>
          <li>For each unvisited neighbor v of u: if dist[u] + w(u,v) {"<"} dist[v], update dist[v].</li>
        </ol>
        <p>
          <strong>Time complexity:</strong> O(V²) with a simple array. O((V + E) log V) with a
          min-heap (priority queue).
        </p>
        <p>
          <strong>Limitation:</strong> Does NOT work with negative edge weights. Use Bellman-Ford for
          graphs with negative weights.
        </p>
        <p>
          <strong>Real-world applications:</strong> GPS navigation, network routing protocols (OSPF),
          social network "degrees of separation."
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\text{dist}[v] = \min_{u \to v} (\text{dist}[u] + w(u, v))" display />
        <KaTeXRenderer math="\text{Time: } O(V^2) \text{ or } O((V+E)\log V)" display />
      </div>
    ),
    insight:
      'Dijkstra is greedy: it never revisits a node once visited. This works because the shortest path to any visited node is already known. Negative weights break this invariant.',
  },
  {
    id: 'prim',
    title: "Prim's Algorithm",
    simple:
      "Prim finds a Minimum Spanning Tree (MST) by growing it one edge at a time. Start from any node and always add the cheapest edge that connects a new node to the growing tree.",
    analogy:
      'Building a road network: start from any town and keep adding the cheapest road that connects a new town. Each new town connects by the cheapest available road — no cycles, just continuous expansion.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Algorithm:</strong> Start with an arbitrary node. Maintain a set of nodes in the MST.
          Repeatedly find the edge with minimum weight connecting a node in MST to a node outside, then
          add it.
        </p>
        <p>
          <strong>Time complexity:</strong> O(V²) with a simple array. O(E log V) with a min-heap.
        </p>
        <p>
          <strong>Proof of optimality:</strong> By the cut property — for any cut of the graph, the
          minimum-weight edge crossing the cut is in the MST. Prim always picks such an edge.
        </p>
        <p>
          <strong>Applications:</strong> Network design (minimize cable length), clustering (single
          linkage), approximate TSP solutions.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\text{MST} = \{(u,v) : \text{minimum weight edge crossing the cut}\}" display />
        <KaTeXRenderer math="|E_{\text{MST}}| = V - 1" display />
      </div>
    ),
    insight:
      "Prim and Kruskal find the same MST (if edge weights are distinct). Prim grows a single tree; Kruskal merges components. Use Prim for dense graphs (V² is fine), Kruskal for sparse (sort E edges).",
  },
  {
    id: 'kruskal',
    title: "Kruskal's Algorithm",
    simple:
      'Kruskal finds the MST by sorting all edges by weight and adding them one by one — skipping any edge that would create a cycle. Uses Union-Find (disjoint sets) for cycle detection.',
    analogy:
      'Sorting cables by cost and connecting buildings greedily. If two buildings are already connected (same set), skip the cable. Otherwise, connect them and merge their groups.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Algorithm:</strong> Sort all edges by weight. Iterate through edges: if the two
          endpoints are in different components, add the edge and merge their components. Stop when
          V − 1 edges are added.
        </p>
        <p>
          <strong>Union-Find:</strong> A data structure that supports O(α(n)) amortized union and find
          operations (α is the inverse Ackermann function — effectively constant).
        </p>
        <p>
          <strong>Time complexity:</strong> O(E log E) for sorting, then O(E · α(V)) for the union-find
          operations. Overall O(E log E).
        </p>
        <p>
          <strong>Proof of optimality:</strong> By the cycle property — the maximum-weight edge in any
          cycle is NOT in the MST. Kruskal never adds an edge that completes a cycle.
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\text{Sort edges: } w(e_1) \leq w(e_2) \leq \cdots" display />
        <KaTeXRenderer math="\text{For each } e_i: \text{if } \text{find}(u) \neq \text{find}(v), \text{add } e_i" display />
      </div>
    ),
    insight:
      'Union-Find is the key to Kruskal efficiency. Without it, cycle detection would be O(V) per edge. With it, nearly O(1) — making the sort the bottleneck.',
  },
  {
    id: 'bfs',
    title: 'Breadth-First Search (BFS)',
    simple:
      'BFS explores a graph level by level — visiting all neighbors of the current node before moving deeper. It finds the shortest path in unweighted graphs.',
    analogy:
      'Ripples in a pond: a stone falls and creates concentric waves. BFS explores like the ripples — visiting every node at distance 1, then every node at distance 2, and so on.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Algorithm:</strong> Use a queue. Start by enqueuing the source node. Dequeue a node,
          visit it, and enqueue all unvisited neighbors. Repeat until the queue is empty.
        </p>
        <p>
          <strong>Time complexity:</strong> O(V + E) — every vertex and edge is processed once.
        </p>
        <p>
          <strong>Key property:</strong> In an unweighted graph, BFS finds the shortest path (minimum
          number of edges) from the source to every other node. This is because nodes are explored in
          order of their distance from the source.
        </p>
        <p>
          <strong>Applications:</strong> Shortest path in unweighted graphs, level-order tree traversal,
          connected components, bipartite checking, web crawling (breadth-first page exploration).
        </p>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\text{Queue: source} \to \text{neighbors of source} \to \text{distance-2 nodes} \to \cdots" display />
        <KaTeXRenderer math="\text{dist}[v] = \text{number of edges from source to } v" display />
      </div>
    ),
    insight:
      'BFS is optimal for unweighted shortest paths. For weighted graphs, use Dijkstra (which is essentially BFS + greedy).',
  },
  {
    id: 'dfs',
    title: 'Depth-First Search (DFS)',
    simple:
      'DFS explores as deep as possible before backtracking. It uses a stack (or recursion) and is useful for topological sorting, cycle detection, and connected components.',
    analogy:
      'Exploring a maze: always go forward until you hit a dead end, then backtrack to the last fork and try a different path. DFS dives deep before it goes wide.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Algorithm:</strong> Use a stack (or recursion). Push the source node. Pop a node, visit
          it, and push all unvisited neighbors. Repeat until the stack is empty.
        </p>
        <p>
          <strong>Time complexity:</strong> O(V + E).
        </p>
        <p>
          <strong>Applications:</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li><strong>Topological sort:</strong> Post-order DFS on a DAG gives a valid topological ordering.</li>
          <li><strong>Cycle detection:</strong> If DFS encounters a "gray" (in-progress) node, a cycle exists.</li>
          <li><strong>Connected components:</strong> Run DFS from each unvisited node.</li>
          <li><strong>Strongly connected components:</strong> Tarjan's or Kosaraju's algorithm uses DFS twice.</li>
        </ul>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="\text{Stack: } v \to \text{unvisited neighbor} \to \text{its unvisited neighbor} \to \cdots \to \text{backtrack}" display />
      </div>
    ),
    insight:
      'DFS and BFS have the same time complexity but explore very differently. DFS is memory-efficient (O(V) stack space vs O(V) queue for BFS in worst case), but BFS gives shortest paths.',
  },
  {
    id: 'comparing-algorithms',
    title: 'Comparing Algorithms',
    simple:
      'Dijkstra for shortest paths (weighted). BFS for shortest paths (unweighted). Prim for MST (growing tree). Kruskal for MST (edge sorting). DFS for structure analysis.',
    analogy:
      'Choosing a tool: a screwdriver (BFS) is fine for simple screws. For complex bolts (weighted edges), use a wrench (Dijkstra). To connect all nodes minimally (MST), use Prim (build from inside out) or Kruskal (sort and connect).',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Decision guide:</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Shortest path, unweighted edges → <strong>BFS</strong> O(V + E)</li>
          <li>Shortest path, non-negative weights → <strong>Dijkstra</strong> O((V + E) log V)</li>
          <li>Shortest path, negative weights → <strong>Bellman-Ford</strong> O(VE)</li>
          <li>Minimum spanning tree, sparse graph → <strong>Kruskal</strong> O(E log E)</li>
          <li>Minimum spanning tree, dense graph → <strong>Prim</strong> O(V²)</li>
          <li>Topological sort → <strong>DFS</strong> O(V + E)</li>
          <li>Connectivity / components → <strong>DFS or BFS</strong> O(V + E)</li>
        </ul>
      </div>
    ),
    notation: (
      <div className="space-y-1">
        <KaTeXRenderer math="O(V + E) \leq O((V+E)\log V) \leq O(V^2)" display />
        <p className="text-xs text-muted-foreground mt-1">Complexity hierarchy for graph algorithms</p>
      </div>
    ),
    insight:
      'Graph algorithm selection depends on: (1) problem type (shortest path vs MST vs traversal), (2) edge weights (none, positive, or negative), and (3) graph density (sparse vs dense).',
  },
  {
    id: 'applications',
    title: 'Real-World Applications',
    simple:
      'Graph algorithms power GPS navigation (Dijkstra), internet routing (OSPF/Dijkstra), social networks (BFS for friend suggestions), and circuit design (Prim/Kruskal for minimal wiring).',
    analogy:
      'Google Maps uses Dijkstra to find your route. Facebook uses BFS to calculate degrees of separation. Power companies use Prim to connect cities with minimum cable cost.',
    detail: (
      <div className="space-y-2">
        <p>
          <strong>Network routing (OSPF):</strong> The Open Shortest Path First protocol runs Dijkstra
          at every router to compute the shortest path to every destination. Each router knows the
          full network topology (link-state database).
        </p>
        <p>
          <strong>GPS navigation:</strong> Modern navigation systems use Dijkstra variants (A*, CH)
          on road graphs with billions of edges. Edge weights encode distance, travel time, or fuel
          cost.
        </p>
        <p>
          <strong>Social networks:</strong> BFS computes "degrees of separation." Facebook's "people
          you may know" uses BFS to find nodes at distance 2 (friends of friends).
        </p>
        <p>
          <strong>MST applications:</strong> Telecommunication network design, circuit board wiring,
          clustering analysis (single-linkage clustering = MST + cut largest edge), approximate
          traveling salesman solutions.
        </p>
      </div>
    ),
    insight:
      'Every time you use Google Maps, you are running graph algorithms. The world is a graph — nodes are intersections, edges are roads, and weights are distances or travel times.',
  },
]
