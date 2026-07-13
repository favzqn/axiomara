import type { BoolVar, KMap, KMapCell, KMapGroup } from './types'

const GRAY_CODE = ['00', '01', '11', '10']

export function buildKMap(vars: BoolVar[], minterms: number[]): KMap {
  const n = vars.length
  if (n < 2 || n > 4) throw new Error('K-Map supports 2-4 variables')

  const rowVars = vars.slice(0, Math.ceil(n / 2))
  const colVars = vars.slice(Math.ceil(n / 2))
  const rows = Math.pow(2, rowVars.length)
  const cols = Math.pow(2, colVars.length)

  const cells: KMapCell[][] = []
  const mintermSet = new Set(minterms)

  for (let r = 0; r < rows; r++) {
    cells[r] = []
    for (let c = 0; c < cols; c++) {
      const rowBits = GRAY_CODE[r].slice(-rowVars.length)
      const colBits = GRAY_CODE[c].slice(-colVars.length)
      const bits = rowBits + colBits

      let minterm = 0
      for (let i = 0; i < bits.length; i++) {
        if (bits[i] === '1') minterm += Math.pow(2, n - 1 - i)
      }

      cells[r][c] = {
        row: r,
        col: c,
        value: mintermSet.has(minterm) ? 1 : 0,
        minterm,
        grouped: false,
        groupColor: '',
      }
    }
  }

  const groups = findGroups(cells, rows, cols)
  const simplified = groupsToExpression(groups, vars)

  return { vars, cells, groups, simplified }
}

const GROUP_COLORS = [
  '#059669', '#0284c7', '#d97706', '#dc2626',
  '#7c3aed', '#0891b2', '#ca8a04', '#e11d48',
]

function findGroups(cells: KMapCell[][], rows: number, cols: number): KMapGroup[] {
  const groups: KMapGroup[] = []
  const sizes = getValidGroupSizes(rows, cols)

  for (const [gr, gc] of sizes) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const groupCells: { row: number; col: number }[] = []
        let allOnes = true

        for (let dr = 0; dr < gr; dr++) {
          for (let dc = 0; dc < gc; dc++) {
            const rr = (r + dr) % rows
            const cc = (c + dc) % cols
            if (cells[rr][cc].value !== 1) {
              allOnes = false
              break
            }
            groupCells.push({ row: rr, col: cc })
          }
          if (!allOnes) break
        }

        if (allOnes && groupCells.length > 0) {
          const alreadyCovered = groups.some((g) =>
            groupCells.every((gc) => g.cells.some((ec) => ec.row === gc.row && ec.col === gc.col))
          )
          if (!alreadyCovered) {
            groups.push({
              cells: groupCells,
              color: GROUP_COLORS[groups.length % GROUP_COLORS.length],
            })
          }
        }
      }
    }
  }

  // Mark cells with group colors
  for (const group of groups) {
    for (const gc of group.cells) {
      cells[gc.row][gc.col].grouped = true
      cells[gc.row][gc.col].groupColor = group.color
    }
  }

  return groups
}

function getValidGroupSizes(rows: number, cols: number): [number, number][] {
  const sizes: [number, number][] = []
  for (let gr = rows; gr >= 1; gr /= 2) {
    for (let gc = cols; gc >= 1; gc /= 2) {
      if (gr * gc >= 1) sizes.push([gr, gc])
    }
  }
  return sizes.sort((a, b) => (b[0] * b[1]) - (a[0] * a[1]))
}

function groupsToExpression(groups: KMapGroup[], vars: BoolVar[]): string {
  if (groups.length === 0) return '0'
  return groups
    .map((g) => {
      const firstCell = g.cells[0]
      const n = vars.length
      const bits = firstCell.row.toString(2).padStart(Math.ceil(n / 2), '0') +
        firstCell.col.toString(2).padStart(n - Math.ceil(n / 2), '0')

      const terms: string[] = []
      for (let i = 0; i < n; i++) {
        const bit = bits[i]
        if (bit === '1') terms.push(vars[i])
        else terms.push(vars[i] + "'")
      }
      return terms.join('')
    })
    .join(' + ')
}

export function kmapToLatex(kmap: KMap): string {
  const { vars, cells } = kmap
  const rowVars = vars.slice(0, Math.ceil(vars.length / 2))
  const colVars = vars.slice(Math.ceil(vars.length / 2))

  let latex = '\\begin{array}{c|'
  for (let c = 0; c < cells[0].length; c++) latex += 'c'
  latex += '}\n'

  // Header
  latex += `${rowVars.join('')}`
  for (let c = 0; c < cells[0].length; c++) {
    const bits = GRAY_CODE[c].slice(-colVars.length)
    const labels = bits.split('').map((b, i) => b === '1' ? colVars[i] : `\\overline{${colVars[i]}}`)
    latex += ` & ${labels.join('')}`
  }
  latex += ' \\\\\n\\hline\n'

  // Rows
  for (let r = 0; r < cells.length; r++) {
    const bits = GRAY_CODE[r].slice(-rowVars.length)
    const labels = bits.split('').map((b, i) => b === '1' ? rowVars[i] : `\\overline{${rowVars[i]}}`)
    latex += labels.join('')
    for (let c = 0; c < cells[r].length; c++) {
      latex += ` & ${cells[r][c].value}`
    }
    latex += ' \\\\\n'
  }

  latex += '\\end{array}'
  return latex
}
