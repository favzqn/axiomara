import type { BoolExpr, SimplificationStep } from './types'

const VAR_NAMES = ['A', 'B', 'C', 'D']

export function parseBoolExpr(input: string): BoolExpr {
  const tokens = tokenizeBool(input.trim())
  let pos = 0

  const peek = () => (pos < tokens.length ? tokens[pos] : '')
  const advance = () => tokens[pos++]

  const parseExpr = (): BoolExpr => parseOr()

  const parseOr = (): BoolExpr => {
    let left = parseAnd()
    while (peek() === '+') {
      advance()
      left = { type: 'or', left, right: parseAnd() }
    }
    return left
  }

  const parseAnd = (): BoolExpr => {
    let left = parseAtom()
    while (peek() !== '' && peek() !== '+' && peek() !== ')') {
      const right = parseAtom()
      left = { type: 'and', left, right }
    }
    return left
  }

  const parseAtom = (): BoolExpr => {
    if (peek() === '(') {
      advance()
      const expr = parseExpr()
      if (peek() === ')') advance()
      return expr
    }
    const token = peek()
    if (token && VAR_NAMES.includes(token)) {
      advance()
      const complement = peek() === "'"
      if (complement) advance()
      return { type: 'var', name: token as import('./types').BoolVar, complement }
    }
    throw new Error(`Unexpected token: ${token}`)
  }

  return parseExpr()
}

function tokenizeBool(input: string): string[] {
  const tokens: string[] = []
  let i = 0
  while (i < input.length) {
    if (input[i] === ' ') { i++; continue }
    if ('+()'.includes(input[i])) {
      tokens.push(input[i])
      i++
    } else if (input[i] === "'") {
      tokens.push("'")
      i++
    } else if (VAR_NAMES.includes(input[i].toUpperCase())) {
      tokens.push(input[i].toUpperCase())
      i++
    } else {
      throw new Error(`Unknown character: ${input[i]}`)
    }
  }
  return tokens
}

export function exprToBoolString(expr: BoolExpr): string {
  switch (expr.type) {
    case 'var':
      return expr.name + (expr.complement ? "'" : '')
    case 'and':
      return exprToBoolString(expr.left) + exprToBoolString(expr.right)
    case 'or':
      return `(${exprToBoolString(expr.left)} + ${exprToBoolString(expr.right)})`
  }
}

export function exprToLatex(expr: BoolExpr): string {
  switch (expr.type) {
    case 'var':
      return expr.complement ? `\\overline{${expr.name}}` : expr.name
    case 'and':
      return exprToLatex(expr.left) + ' ' + exprToLatex(expr.right)
    case 'or':
      return `${exprToLatex(expr.left)} + ${exprToLatex(expr.right)}`
  }
}

export function evaluateBoolExpr(expr: BoolExpr, assignment: Record<string, boolean>): boolean {
  switch (expr.type) {
    case 'var': {
      const val = assignment[expr.name] ?? false
      return expr.complement ? !val : val
    }
    case 'and':
      return evaluateBoolExpr(expr.left, assignment) && evaluateBoolExpr(expr.right, assignment)
    case 'or':
      return evaluateBoolExpr(expr.left, assignment) || evaluateBoolExpr(expr.right, assignment)
  }
}

export function simplify(expr: BoolExpr): SimplificationStep[] {
  const steps: SimplificationStep[] = []
  let current = exprToBoolString(expr)

  steps.push({ from: current, to: current, law: 'Original expression' })

  let changed = true
  while (changed) {
    changed = false
    let next = current

    // Complement law: X·X' → 0
    for (const v of VAR_NAMES) {
      const pat1 = `${v}${v}'`
      const pat2 = `${v}'${v}`
      if (next.includes(pat1)) {
        next = next.replace(new RegExp(escapeRegex(pat1), 'g'), '0')
        changed = true
        steps.push({ from: current, to: next, law: `Complement law: ${v}·${v}' = 0` })
        current = next
        break
      }
      if (next.includes(pat2)) {
        next = next.replace(new RegExp(escapeRegex(pat2), 'g'), '0')
        changed = true
        steps.push({ from: current, to: next, law: `Complement law: ${v}'·${v} = 0` })
        current = next
        break
      }
    }

    // Null law: 0 + X → X, X + 0 → X, 0·X → 0, X·0 → 0
    if (current.includes('(0 + ') || current.includes('+ 0)')) {
      next = current.replace(/\(0 \+ ([^)]+)\)/g, '$1').replace(/\(([^)]+) \+ 0\)/g, '$1')
      if (next !== current) {
        changed = true
        steps.push({ from: current, to: next, law: 'Null law: 0 + X = X' })
        current = next
      }
    }
    if (current.includes('0+') || current.includes('+0')) {
      next = current.replace(/0\+/g, '').replace(/\+0/g, '')
      if (next !== current) {
        changed = true
        steps.push({ from: current, to: next, law: 'Null law: 0·X = 0' })
        current = next
      }
    }

    // Identity law: 1·X → X, X·1 → X
    next = current.replace(/1([A-Z])/g, '$1').replace(/([A-Z])1/g, '$1')
    if (next !== current) {
      changed = true
      steps.push({ from: current, to: next, law: 'Identity law: 1·X = X' })
      current = next
    }

    // Absorption: X + X·Y → X
    for (const v of VAR_NAMES) {
      for (const w of VAR_NAMES) {
        if (v === w) continue
        const pat1 = `${v} + ${v}${w}`
        const pat2 = `${v} + ${w}${v}`
        if (next.includes(pat1)) {
          next = next.replace(new RegExp(escapeRegex(pat1), 'g'), v)
          changed = true
          steps.push({ from: current, to: next, law: `Absorption: ${v} + ${v}·${w} = ${v}` })
          current = next
          break
        }
        if (next.includes(pat2)) {
          next = next.replace(new RegExp(escapeRegex(pat2), 'g'), v)
          changed = true
          steps.push({ from: current, to: next, law: `Absorption: ${v} + ${w}·${v} = ${v}` })
          current = next
          break
        }
      }
    }

    // Idempotent: X + X → X
    for (const v of VAR_NAMES) {
      const pat = `${v} + ${v}`
      if (next.includes(pat)) {
        next = next.replace(new RegExp(escapeRegex(pat), 'g'), v)
        changed = true
        steps.push({ from: current, to: next, law: `Idempotent: ${v} + ${v} = ${v}` })
        current = next
        break
      }
    }
  }

  return steps
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function getVariables(expr: BoolExpr): string[] {
  const vars = new Set<string>()
  const walk = (n: BoolExpr) => {
    if (n.type === 'var') vars.add(n.name)
    else { walk(n.left); walk(n.right) }
  }
  walk(expr)
  return [...vars].sort()
}
