import { useLogicStore } from '@/modules/logic/store'

export default function TruthTable() {
  const { truthTable } = useLogicStore()

  if (!truthTable) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground uppercase tracking-wide">Truth Table</h3>
        <p className="text-sm text-muted-foreground">Generate a truth table from an expression.</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-3 text-sm font-semibold text-foreground uppercase tracking-wide">Truth Table</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {truthTable.vars.map((v) => (
                <th key={v} className="px-3 py-2 text-center font-mono font-semibold text-foreground">
                  {v}
                </th>
              ))}
              <th className="px-3 py-2 text-center font-mono font-semibold text-foreground border-l border-border">
                Result
              </th>
            </tr>
          </thead>
          <tbody>
            {truthTable.rows.map((row, i) => (
              <tr
                key={i}
                className={`border-b border-border last:border-0 ${
                  row.result ? 'bg-accent/5' : ''
                }`}
              >
                {truthTable.vars.map((v) => (
                  <td key={v} className="px-3 py-1.5 text-center font-mono text-muted-foreground">
                    {row[v] ? 'T' : 'F'}
                  </td>
                ))}
                <td className={`px-3 py-1.5 text-center font-mono font-semibold border-l border-border ${
                  row.result ? 'text-accent' : 'text-muted-foreground'
                }`}>
                  {row.result ? 'T' : 'F'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
        <span>Rows: {truthTable.rows.length}</span>
        <span>True: {truthTable.rows.filter((r) => r.result).length}</span>
        <span>False: {truthTable.rows.filter((r) => !r.result).length}</span>
      </div>
    </div>
  )
}
