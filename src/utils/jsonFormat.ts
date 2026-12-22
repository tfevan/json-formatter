const WHITESPACE = new Set([' ', '\n', '\r', '\t'])

const nextSignificantChar = (source: string, from: number): string => {
  let index = from
  while (index < source.length && WHITESPACE.has(source[index])) index++
  return source.charAt(index)
}

/**
 * Re-indents syntactically valid JSON without parsing values, so numbers and strings
 * (including integers beyond Number.MAX_SAFE_INTEGER) are preserved exactly.
 * Pass `null` as the indent to minify.
 */
export const reformatJson = (source: string, indent: string | null): string => {
  const pretty = indent !== null
  const parts: string[] = []
  let depth = 0
  let inString = false
  let escaped = false

  const newline = (): void => {
    if (pretty) parts.push('\n' + indent.repeat(depth))
  }

  for (let index = 0; index < source.length; index++) {
    const char = source[index]

    if (inString) {
      parts.push(char)
      if (escaped) escaped = false
      else if (char === '\\') escaped = true
      else if (char === '"') inString = false
      continue
    }

    if (WHITESPACE.has(char)) continue

    switch (char) {
      case '"':
        inString = true
        parts.push(char)
        break
      case '{':
      case '[': {
        const closing = char === '{' ? '}' : ']'
        if (nextSignificantChar(source, index + 1) === closing) {
          parts.push(char, closing)
          while (source[index] !== closing) index++
        } else {
          depth++
          parts.push(char)
          newline()
        }
        break
      }
      case '}':
      case ']':
        depth--
        newline()
        parts.push(char)
        break
      case ',':
        parts.push(char)
        newline()
        break
      case ':':
        parts.push(pretty ? ': ' : ':')
        break
      default:
        parts.push(char)
    }
  }

  return parts.join('')
}
