import type { ExprNode, LogicOp, LogicalVar } from './types'

class Parser {
  private pos = 0
  private tokens: string[] = []

  parse(input: string): ExprNode {
    this.pos = 0
    this.tokens = this.tokenize(input)
    const expr = this.parseExpr()
    if (this.pos < this.tokens.length) {
      throw new Error(`Unexpected token: ${this.tokens[this.pos]}`)
    }
    return expr
  }

  private tokenize(input: string): string[] {
    const tokens: string[] = []
    let i = 0
    const s = input.replace(/\s+/g, '')

    while (i < s.length) {
      if (s.substring(i, i + 3) === '<->') {
        tokens.push('BICONDITIONAL')
        i += 3
      } else if (s.substring(i, i + 2) === '->') {
        tokens.push('IMPLIES')
        i += 2
      } else if (s.substring(i, i + 3) === 'XOR' || s[i] === '⊕') {
        tokens.push('XOR')
        i += s[i] === '⊕' ? 1 : 3
      } else if (s.substring(i, i + 3) === 'AND' || s[i] === '∧' || s[i] === '&') {
        tokens.push('AND')
        i += s[i] === '∧' || s[i] === '&' ? 1 : 3
      } else if (s.substring(i, i + 2) === 'OR' || s[i] === '∨' || s[i] === '|') {
        tokens.push('OR')
        i += s[i] === '∨' || s[i] === '|' ? 1 : 2
      } else if (s.substring(i, i + 3) === 'NOT' || s[i] === '¬' || s[i] === '!' || s[i] === '~') {
        tokens.push('NOT')
        i += s[i] === '¬' || s[i] === '!' || s[i] === '~' ? 1 : 3
      } else if (s[i] === '(' || s[i] === ')') {
        tokens.push(s[i])
        i++
      } else if (s[i] === '→') {
        tokens.push('IMPLIES')
        i++
      } else if (s[i] === '↔') {
        tokens.push('BICONDITIONAL')
        i++
      } else if ('PRSQ'.includes(s[i])) {
        tokens.push(s[i])
        i++
      } else {
        throw new Error(`Unknown token at position ${i}: '${s[i]}'`)
      }
    }
    return tokens
  }

  private parseExpr(): ExprNode {
    return this.parseBiconditional()
  }

  private parseBiconditional(): ExprNode {
    let left = this.parseImplication()
    while (this.peek() === 'BICONDITIONAL') {
      this.advance()
      const right = this.parseImplication()
      left = { type: 'op', op: 'BICONDITIONAL', left, right }
    }
    return left
  }

  private parseImplication(): ExprNode {
    let left = this.parseXor()
    while (this.peek() === 'IMPLIES') {
      this.advance()
      const right = this.parseXor()
      left = { type: 'op', op: 'IMPLIES', left, right }
    }
    return left
  }

  private parseXor(): ExprNode {
    let left = this.parseOr()
    while (this.peek() === 'XOR') {
      this.advance()
      const right = this.parseOr()
      left = { type: 'op', op: 'XOR', left, right }
    }
    return left
  }

  private parseOr(): ExprNode {
    let left = this.parseAnd()
    while (this.peek() === 'OR') {
      this.advance()
      const right = this.parseAnd()
      left = { type: 'op', op: 'OR', left, right }
    }
    return left
  }

  private parseAnd(): ExprNode {
    let left = this.parseUnary()
    while (this.peek() === 'AND') {
      this.advance()
      const right = this.parseUnary()
      left = { type: 'op', op: 'AND', left, right }
    }
    return left
  }

  private parseUnary(): ExprNode {
    if (this.peek() === 'NOT') {
      this.advance()
      const child = this.parseUnary()
      return { type: 'neg', child }
    }
    return this.parseAtom()
  }

  private parseAtom(): ExprNode {
    if (this.peek() === '(') {
      this.advance()
      const expr = this.parseExpr()
      if (this.peek() !== ')') throw new Error('Expected closing parenthesis')
      this.advance()
      return expr
    }

    const token = this.peek()
    if (['P', 'Q', 'R', 'S'].includes(token as string)) {
      this.advance()
      return { type: 'var', name: token as LogicalVar }
    }

    throw new Error(`Unexpected token: ${token}`)
  }

  private peek(): string {
    return this.pos < this.tokens.length ? this.tokens[this.pos] : ''
  }

  private advance(): string {
    const token = this.tokens[this.pos]
    this.pos++
    return token
  }
}

export function parseExpression(input: string): ExprNode {
  return new Parser().parse(input)
}

export function exprToString(expr: ExprNode): string {
  switch (expr.type) {
    case 'var':
      return expr.name
    case 'neg':
      return `¬${expr.child.type === 'op' || expr.child.type === 'neg' ? `(${exprToString(expr.child)})` : exprToString(expr.child)}`
    case 'op': {
      const lStr = expr.left.type === 'op' && precedence(expr.left.op) < precedence(expr.op)
        ? `(${exprToString(expr.left)})`
        : exprToString(expr.left)
      const rStr = expr.right.type === 'op' && precedence(expr.right.op) < precedence(expr.op)
        ? `(${exprToString(expr.right)})`
        : exprToString(expr.right)
      const opSymbols: Record<LogicOp, string> = {
        AND: ' ∧ ',
        OR: ' ∨ ',
        NOT: ' ¬ ',
        XOR: ' ⊕ ',
        IMPLIES: ' → ',
        BICONDITIONAL: ' ↔ ',
      }
      return `${lStr}${opSymbols[expr.op]}${rStr}`
    }
  }
}

function precedence(op: LogicOp): number {
  switch (op) {
    case 'BICONDITIONAL': return 1
    case 'IMPLIES': return 2
    case 'OR': return 3
    case 'XOR': return 4
    case 'AND': return 5
    case 'NOT': return 6
  }
}

export function getVariables(expr: ExprNode): LogicalVar[] {
  const vars = new Set<LogicalVar>()
  const walk = (n: ExprNode) => {
    if (n.type === 'var') vars.add(n.name)
    else if (n.type === 'neg') walk(n.child)
    else { walk(n.left); walk(n.right) }
  }
  walk(expr)
  return [...vars].sort()
}
