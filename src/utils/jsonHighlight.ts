type TokenClass =
  'tok-key' | 'tok-string' | 'tok-number' | 'tok-keyword' | 'tok-punctuation' | 'tok-invalid'

const TOKEN_PATTERN =
  /("(?:[^"\\\n]|\\.)*"?)|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b|([{}[\],:])|(\s+)|([^\s{}[\],:"]+)|([\s\S])/g
const KEY_SUFFIX = /\s*:/y

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;' }

const escapeHtml = (text: string): string => text.replace(/[&<>]/g, (char) => ESCAPES[char])

const wrap = (tokenClass: TokenClass, text: string): string =>
  `<span class="${tokenClass}">${escapeHtml(text)}</span>`

/**
 * Turns JSON text into HTML with one span per token, for colouring.
 * It only looks at tokens, not grammar, so half-written or invalid JSON still gets colours.
 * All text is HTML-escaped, so the result is safe to render with v-html.
 */
export const highlightJson = (source: string): string => {
  const parts: string[] = []
  TOKEN_PATTERN.lastIndex = 0

  let match: RegExpExecArray | null
  while ((match = TOKEN_PATTERN.exec(source)) !== null) {
    const [text, string, number, keyword, punctuation, whitespace, word] = match

    if (string !== undefined) {
      KEY_SUFFIX.lastIndex = TOKEN_PATTERN.lastIndex
      parts.push(wrap(KEY_SUFFIX.test(source) ? 'tok-key' : 'tok-string', string))
    } else if (number !== undefined) {
      parts.push(wrap('tok-number', number))
    } else if (keyword !== undefined) {
      parts.push(wrap('tok-keyword', keyword))
    } else if (punctuation !== undefined) {
      parts.push(wrap('tok-punctuation', punctuation))
    } else if (whitespace !== undefined) {
      parts.push(escapeHtml(whitespace))
    } else if (word !== undefined) {
      parts.push(wrap('tok-invalid', word))
    } else {
      parts.push(wrap('tok-invalid', text))
    }
  }

  return parts.join('')
}
