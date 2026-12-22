import type { JsonError } from '@/types/json'

class JsonSyntaxError extends Error {
  constructor(
    message: string,
    readonly position: number
  ) {
    super(message)
  }
}

const WHITESPACE = new Set([' ', '\n', '\r', '\t'])
const LITERALS = ['true', 'false', 'null']
const SIMPLE_ESCAPES = new Set(['"', '\\', '/', 'b', 'f', 'n', 'r', 't'])
const NUMBER_PATTERN = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y
const HEX_PATTERN = /^[0-9a-fA-F]{4}$/

const locate = (source: string, position: number): Pick<JsonError, 'line' | 'column'> => {
  let line = 1
  let lineStart = 0
  for (let index = 0; index < position; index++) {
    if (source[index] === '\n') {
      line++
      lineStart = index + 1
    }
  }
  return { line, column: position - lineStart + 1 }
}

const scan = (source: string): void => {
  let pos = 0

  const fail = (message: string, at: number = pos): never => {
    throw new JsonSyntaxError(message, at)
  }

  const describe = (): string => (pos >= source.length ? 'end of input' : `'${source[pos]}'`)

  const skipWhitespace = (): void => {
    while (pos < source.length && WHITESPACE.has(source[pos])) pos++
  }

  const parseString = (): void => {
    const start = pos
    pos++
    while (pos < source.length) {
      const char = source[pos]
      if (char === '"') {
        pos++
        return
      }
      if (char === '\\') {
        const next = source.charAt(pos + 1)
        if (next === 'u') {
          if (!HEX_PATTERN.test(source.slice(pos + 2, pos + 6))) fail('Invalid unicode escape')
          pos += 6
        } else if (next !== '' && SIMPLE_ESCAPES.has(next)) {
          pos += 2
        } else {
          fail(`Invalid escape sequence '\\${next}'`)
        }
        continue
      }
      if (char < ' ') fail('Unescaped control character in string')
      pos++
    }
    fail('Unterminated string', start)
  }

  const parseNumber = (): void => {
    const start = pos
    NUMBER_PATTERN.lastIndex = pos
    const match = NUMBER_PATTERN.exec(source)
    if (!match) fail('Invalid number')
    pos += match![0].length
    if (/[0-9.eE+-]/.test(source.charAt(pos))) fail('Invalid number', start)
  }

  const parseObject = (): void => {
    pos++
    skipWhitespace()
    if (source.charAt(pos) === '}') {
      pos++
      return
    }
    for (;;) {
      skipWhitespace()
      if (source.charAt(pos) !== '"') {
        fail(`Expected a property name in double quotes but found ${describe()}`)
      }
      parseString()
      skipWhitespace()
      if (source.charAt(pos) !== ':')
        fail(`Expected ':' after property name but found ${describe()}`)
      pos++
      parseValue()
      skipWhitespace()
      const char = source.charAt(pos)
      if (char === ',') {
        pos++
        continue
      }
      if (char === '}') {
        pos++
        return
      }
      fail(`Expected ',' or '}' but found ${describe()}`)
    }
  }

  const parseArray = (): void => {
    pos++
    skipWhitespace()
    if (source.charAt(pos) === ']') {
      pos++
      return
    }
    for (;;) {
      parseValue()
      skipWhitespace()
      const char = source.charAt(pos)
      if (char === ',') {
        pos++
        continue
      }
      if (char === ']') {
        pos++
        return
      }
      fail(`Expected ',' or ']' but found ${describe()}`)
    }
  }

  const parseValue = (): void => {
    skipWhitespace()
    const char = source.charAt(pos)
    if (char === '{') return parseObject()
    if (char === '[') return parseArray()
    if (char === '"') return parseString()
    if (char === '-' || (char >= '0' && char <= '9')) return parseNumber()
    for (const literal of LITERALS) {
      if (source.startsWith(literal, pos)) {
        pos += literal.length
        return
      }
    }
    fail(`Unexpected ${describe()}, expected a value`)
  }

  parseValue()
  skipWhitespace()
  if (pos < source.length) fail(`Unexpected ${describe()} after the end of the JSON value`)
}

/**
 * Checks the source against the JSON grammar and returns the first syntax error found.
 * A hand-written scanner keeps error messages and positions identical across browsers.
 */
export const findSyntaxError = (source: string): JsonError | null => {
  try {
    scan(source)
    return null
  } catch (error) {
    if (error instanceof JsonSyntaxError) {
      return { message: error.message, position: error.position, ...locate(source, error.position) }
    }
    if (error instanceof RangeError) {
      return { message: 'JSON is nested too deeply', position: 0, line: 1, column: 1 }
    }
    throw error
  }
}
