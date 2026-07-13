interface DistanceTableProps {
  distances: number[]
  nodes: string[]
  current: number
}

export default function DistanceTable({ distances, nodes, current }: DistanceTableProps) {
  return (
    <div className="rounded-md border border-border bg-background overflow-hidden">
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-muted">
            <th className="px-2 py-1.5 text-left font-medium">Node</th>
            <th className="px-2 py-1.5 text-left font-medium">Distance</th>
          </tr>
        </thead>
        <tbody>
          {distances.map((d, i) => (
            <tr key={i} className={`border-t border-border ${i === current ? 'bg-emerald-50 dark:bg-emerald-950' : ''}`}>
              <td className="px-2 py-1.5 font-mono">{nodes[i] ?? i + 1}</td>
              <td className="px-2 py-1.5 font-mono">{d === Infinity ? '∞' : d}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
